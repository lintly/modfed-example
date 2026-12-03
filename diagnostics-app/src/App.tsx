import { useEffect, useState, type ReactNode } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useNavigate } from 'react-router-dom';
import { Box, Flex, HStack } from '@plainsightai/bbox/layout';
import { Badge, Button, Text } from '@plainsightai/bbox/atoms';
import { ColorModeToggle } from '@plainsightai/bbox/molecules';
import { LogOutIcon, PlainsightLogo } from '@plainsightai/bbox/icons';
import { AppThemeProvider } from './context/ThemeContext';
import { AuthProvider, useAuth } from './context/AuthContext';
import Login from './components/Login';
import Diagnostics from './components/Diagnostics';
import {
  COUNTER_EVENT_NAME,
  DIAG_COUNTER_KEY,
  readCounter,
  type CounterUpdateDetail,
} from './utils/counters';

function ProtectedRoute({ children }: { children: ReactNode }) {
  const { isAuthenticated } = useAuth();
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }
  return <>{children}</>;
}

function StandaloneDiagnosticsShell() {
  const { logout } = useAuth();
  const navigate = useNavigate();
  const [diagCount, setDiagCount] = useState<number>(() => readCounter(DIAG_COUNTER_KEY));

  useEffect(() => {
    const handleCounterUpdate = (event: Event) => {
      const detail = (event as CustomEvent<CounterUpdateDetail>).detail;
      if (detail?.key === DIAG_COUNTER_KEY) {
        setDiagCount(detail.value);
      }
    };
    window.addEventListener(COUNTER_EVENT_NAME, handleCounterUpdate);
    return () => window.removeEventListener(COUNTER_EVENT_NAME, handleCounterUpdate);
  }, []);

  const handleLogout = () => {
    logout();
    navigate('/login', { replace: true });
  };

  return (
    <Flex direction="column" minH="100vh" w="100%" bg="bg.canvas" color="text.primary">
      {/* Local Header for standalone mode (no left navigation) */}
      <Flex
        as="header"
        h="50px"
        minH="50px"
        maxH="50px"
        px={{ base: '3', md: '5' }}
        align="center"
        justify="space-between"
        bg="bg.header"
        borderBottomWidth="1px"
        borderBottomStyle="solid"
        borderColor="border.subtle"
        gap="2"
      >
        <HStack gap="3" align="center" minW="0">
          <PlainsightLogo height={26} />
          <Box display={{ base: 'none', sm: 'block' }}>
            <Text size="sm" weight="semibold" tone="secondary">
              Diagnostics Standalone
            </Text>
          </Box>
        </HStack>

        <HStack gap={{ base: '2', md: '3' }} align="center">
          <Badge tone="telemetry" size="md">
            Diagnostics ({diagCount})
          </Badge>
          <ColorModeToggle size="sm" />
          <Button
            variant="outline"
            size="sm"
            leftIcon={<LogOutIcon size="xs" />}
            onClick={handleLogout}
          >
            Logout
          </Button>
        </HStack>
      </Flex>

      {/* Main Content Area loading the exposed Diagnostics.tsx component */}
      <Box as="main" flex="1" p={{ base: '4', md: '8' }} overflowY="auto">
        <Diagnostics count={diagCount} onCountChange={setDiagCount} />
      </Box>
    </Flex>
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
              path="/"
              element={
                <ProtectedRoute>
                  <StandaloneDiagnosticsShell />
                </ProtectedRoute>
              }
            />
            <Route
              path="/diagnostics"
              element={
                <ProtectedRoute>
                  <StandaloneDiagnosticsShell />
                </ProtectedRoute>
              }
            />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </BrowserRouter>
      </AuthProvider>
    </AppThemeProvider>
  );
}
