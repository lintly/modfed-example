import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';

export const TOKEN_STORAGE_KEY = 'token';
export const USER_STORAGE_KEY = 'modfed_user';
const AUTH_EVENT_NAME = 'modfed:auth-change';

interface AuthContextValue {
  token: string | null;
  username: string;
  isAuthenticated: boolean;
  login: (username: string) => string;
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function readSessionToken(): string | null {
  if (typeof window === 'undefined') return null;
  try {
    return window.sessionStorage.getItem(TOKEN_STORAGE_KEY);
  } catch {
    return null;
  }
}

export function readSessionUser(): string {
  if (typeof window === 'undefined') return 'demo@plainsight.ai';
  try {
    return window.sessionStorage.getItem(USER_STORAGE_KEY) || 'demo@plainsight.ai';
  } catch {
    return 'demo@plainsight.ai';
  }
}

function createMockToken(username: string): string {
  const payload = btoa(
    JSON.stringify({
      sub: username || 'demo@plainsight.ai',
      iss: 'plainsight-modfed-auth',
      iat: Math.floor(Date.now() / 1000),
    }),
  );
  return `ps_modfed_${payload}`;
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [token, setToken] = useState<string | null>(readSessionToken);
  const [username, setUsername] = useState<string>(readSessionUser);

  const login = useCallback((user: string) => {
    const cleanUser = user.trim() || 'demo@plainsight.ai';
    const nextToken = createMockToken(cleanUser);
    try {
      window.sessionStorage.setItem(TOKEN_STORAGE_KEY, nextToken);
      window.sessionStorage.setItem(USER_STORAGE_KEY, cleanUser);
    } catch {
      // ignore storage errors
    }
    setToken(nextToken);
    setUsername(cleanUser);
    window.dispatchEvent(new CustomEvent(AUTH_EVENT_NAME));
    return nextToken;
  }, []);

  const logout = useCallback(() => {
    try {
      window.sessionStorage.removeItem(TOKEN_STORAGE_KEY);
      window.sessionStorage.removeItem(USER_STORAGE_KEY);
    } catch {
      // ignore storage errors
    }
    setToken(null);
    window.dispatchEvent(new CustomEvent(AUTH_EVENT_NAME));
  }, []);

  useEffect(() => {
    const syncAuth = () => {
      setToken(readSessionToken());
      setUsername(readSessionUser());
    };
    window.addEventListener(AUTH_EVENT_NAME, syncAuth);
    window.addEventListener('storage', syncAuth);
    return () => {
      window.removeEventListener(AUTH_EVENT_NAME, syncAuth);
      window.removeEventListener('storage', syncAuth);
    };
  }, []);

  const value = useMemo(
    () => ({
      token,
      username,
      isAuthenticated: Boolean(token),
      login,
      logout,
    }),
    [token, username, login, logout],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return ctx;
}
