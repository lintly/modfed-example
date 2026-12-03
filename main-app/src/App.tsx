import { lazy, Suspense, useEffect, useState, type ReactNode } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { Flex, VStack } from '@plainsightai/bbox/layout';
import { Spinner, Text } from '@plainsightai/bbox/atoms';
import { AppThemeProvider } from './context/ThemeContext';
import { AuthProvider, useAuth } from './context/AuthContext';
import Login from './components/Login';
import Hub from './components/Hub';
import MainLayout from './components/MainLayout';
import { RemoteModuleBoundary } from './components/RemoteModuleBoundary';
import {
  COUNTER_EVENT_NAME,
  DIAG_COUNTER_KEY,
  OP_COUNTER_KEY,
  readCounter,
  type CounterUpdateDetail,
} from './utils/counters';

const RemoteOperator = lazy(() => import('operator_app/Operator'));
const RemoteDiagnostics = lazy(() => import('diagnostics_app/Diagnostics'));

function ProtectedRoute({ children }: { children: ReactNode }) {
  const { isAuthenticated } = useAuth();
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }
  return <>{children}</>;
}

function ModuleLoadingFallback({ label }: { label: string }) {
  return (
    <Flex minH="300px" align="center" justify="center" w="100%">
      <VStack gap="3">
        <Spinner size="lg" label={label} />
        <Text size="sm" tone="secondary">
          {label}
        </Text>
      </VStack>
    </Flex>
  );
}

function AuthenticatedShell() {
  const location = useLocation();
  const [opCount, setOpCount] = useState<number>(() => readCounter(OP_COUNTER_KEY));
  const [diagCount, setDiagCount] = useState<number>(() => readCounter(DIAG_COUNTER_KEY));

  useEffect(() => {
    const handleCounterUpdate = (event: Event) => {
      const detail = (event as CustomEvent<CounterUpdateDetail>).detail;
      if (detail?.key === OP_COUNTER_KEY) {
        setOpCount(detail.value);
      } else if (detail?.key === DIAG_COUNTER_KEY) {
        setDiagCount(detail.value);
      }
    };

    const syncFromStorage = () => {
      setOpCount(readCounter(OP_COUNTER_KEY));
      setDiagCount(readCounter(DIAG_COUNTER_KEY));
    };

    window.addEventListener(COUNTER_EVENT_NAME, handleCounterUpdate);
    window.addEventListener('storage', syncFromStorage);
    return () => {
      window.removeEventListener(COUNTER_EVENT_NAME, handleCounterUpdate);
      window.removeEventListener('storage', syncFromStorage);
    };
  }, []);

  return (
    <MainLayout opCount={opCount} diagCount={diagCount}>
      <Routes location={location}>
        <Route path="/hub" element={<Hub opCount={opCount} diagCount={diagCount} />} />
        <Route
          path="/operator"
          element={
            <RemoteModuleBoundary
              key="operator"
              remoteName="operator-app (Operator.tsx)"
              remoteUrl="http://localhost:3001/remoteEntry.js"
            >
              <Suspense fallback={<ModuleLoadingFallback label="Loading federated Operator module..." />}>
                <RemoteOperator count={opCount} onCountChange={setOpCount} />
              </Suspense>
            </RemoteModuleBoundary>
          }
        />
        <Route
          path="/diagnostics"
          element={
            <RemoteModuleBoundary
              key="diagnostics"
              remoteName="diagnostics-app (Diagnostics.tsx)"
              remoteUrl="http://localhost:3002/remoteEntry.js"
            >
              <Suspense
                fallback={<ModuleLoadingFallback label="Loading federated Diagnostics module..." />}
              >
                <RemoteDiagnostics count={diagCount} onCountChange={setDiagCount} />
              </Suspense>
            </RemoteModuleBoundary>
          }
        />
        <Route path="*" element={<Navigate to="/hub" replace />} />
      </Routes>
    </MainLayout>
  );
}

export default function App() {
  return (
    <AppThemeProvider>
      <AuthProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route
              path="/*"
              element={
                <ProtectedRoute>
                  <AuthenticatedShell />
                </ProtectedRoute>
              }
            />
          </Routes>
        </BrowserRouter>
      </AuthProvider>
    </AppThemeProvider>
  );
}
