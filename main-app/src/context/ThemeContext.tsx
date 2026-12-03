import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { BBoxProvider } from '@plainsightai/bbox/provider';

type ColorMode = 'light' | 'dark';

interface ThemeModeContextValue {
  colorMode: ColorMode;
  setColorMode: (mode: ColorMode) => void;
  toggleColorMode: () => void;
}

const STORAGE_KEY = 'modfed_color_mode';
const EVENT_NAME = 'modfed:color-mode-change';

const ThemeModeContext = createContext<ThemeModeContextValue | undefined>(undefined);

function getInitialColorMode(): ColorMode {
  if (typeof window === 'undefined') return 'dark';
  try {
    const docMode = document.documentElement.getAttribute('data-mode');
    if (docMode === 'light' || docMode === 'dark') {
      return docMode;
    }
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored === 'light' || stored === 'dark') {
      return stored;
    }
  } catch {
    // ignore storage errors
  }
  return 'dark';
}

export function AppThemeProvider({ children }: { children: ReactNode }) {
  const [colorMode, setColorModeState] = useState<ColorMode>(getInitialColorMode);

  const setColorMode = useCallback((nextMode: ColorMode) => {
    setColorModeState(nextMode);
    try {
      localStorage.setItem(STORAGE_KEY, nextMode);
    } catch {
      // ignore storage errors
    }
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent<ColorMode>(EVENT_NAME, { detail: nextMode }));
    }
  }, []);

  const toggleColorMode = useCallback(() => {
    setColorMode(colorMode === 'dark' ? 'light' : 'dark');
  }, [colorMode, setColorMode]);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const handleCustomEvent = (e: Event) => {
      const mode = (e as CustomEvent<ColorMode>).detail;
      if (mode === 'light' || mode === 'dark') {
        setColorModeState(mode);
      }
    };

    const handleStorage = (e: StorageEvent) => {
      if (e.key === STORAGE_KEY && (e.newValue === 'light' || e.newValue === 'dark')) {
        setColorModeState(e.newValue);
      }
    };

    window.addEventListener(EVENT_NAME, handleCustomEvent);
    window.addEventListener('storage', handleStorage);
    return () => {
      window.removeEventListener(EVENT_NAME, handleCustomEvent);
      window.removeEventListener('storage', handleStorage);
    };
  }, []);

  const value = useMemo(
    () => ({ colorMode, setColorMode, toggleColorMode }),
    [colorMode, setColorMode, toggleColorMode],
  );

  return (
    <ThemeModeContext.Provider value={value}>
      <BBoxProvider
        theme="plainsight"
        colorMode={colorMode}
        onColorModeChange={setColorMode}
        syncDocumentAttributes
      >
        {children}
      </BBoxProvider>
    </ThemeModeContext.Provider>
  );
}

export function useAppThemeMode() {
  const ctx = useContext(ThemeModeContext);
  if (!ctx) {
    throw new Error('useAppThemeMode must be used within AppThemeProvider');
  }
  return ctx;
}
