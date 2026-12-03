import { useState, type FormEvent } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { Box, Flex, VStack, HStack } from '@plainsightai/bbox/layout';
import { Button, Heading, Input, Text, Badge, Code } from '@plainsightai/bbox/atoms';
import { Card, CardHeader, CardBody, CardFooter, ColorModeToggle, FormField } from '@plainsightai/bbox/molecules';
import { PlainsightLogo, CheckCircleIcon } from '@plainsightai/bbox/icons';
import { useAuth } from '../context/AuthContext';

export default function Login() {
  const { isAuthenticated, login } = useAuth();
  const navigate = useNavigate();
  const [username, setUsername] = useState('demo@plainsight.ai');
  const [password, setPassword] = useState('plainsight-modfed-2026');
  const [error, setError] = useState('');

  if (isAuthenticated) {
    return <Navigate to="/" replace />;
  }

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!username.trim() || !password.trim()) {
      setError('Please enter both username and password.');
      return;
    }
    setError('');
    login(username);
    navigate('/', { replace: true });
  };

  return (
    <Flex
      minH="100vh"
      w="100%"
      direction="column"
      bg="bg.canvas"
      color="text.primary"
      p={{ base: '4', md: '8' }}
    >
      <Flex justify="space-between" align="center" w="100%" maxW="1200px" mx="auto" mb="6">
        <HStack gap="3">
          <PlainsightLogo height={28} />
          <Badge tone="info" size="sm">
            Diagnostics App
          </Badge>
        </HStack>
        <ColorModeToggle size="sm" />
      </Flex>

      <Flex flex="1" align="center" justify="center" w="100%">
        <Box w="100%" maxW="440px">
          <Card variant="elevated" padding="lg">
            <form onSubmit={handleSubmit}>
              <CardHeader>
                <VStack align="stretch" gap="2">
                  <HStack justify="space-between" align="center" flexWrap="wrap" gap="2">
                    <Badge tone="telemetry" size="sm">
                      MODULE FEDERATION DEMO
                    </Badge>
                    <Badge tone="neutral" size="sm">
                      sessionStorage Auth
                    </Badge>
                  </HStack>
                  <Heading as="h1" size="xl">
                    Sign in to Diagnostics App
                  </Heading>
                  <Text size="sm" tone="secondary">
                    Standalone Diagnostics authentication. Stores token in sessionStorage for local standalone execution.
                  </Text>
                </VStack>
              </CardHeader>

              <CardBody>
                <VStack gap="4" align="stretch" py="2">
                  <FormField
                    label="Email / Username"
                    required
                    helperText="Emulated login — stores token in sessionStorage"
                  >
                    <Input
                      type="text"
                      value={username}
                      onChange={(e) => setUsername(e.target.value)}
                      placeholder="demo@plainsight.ai"
                      autoComplete="username"
                    />
                  </FormField>

                  <FormField
                    label="Password"
                    required
                    errorText={error || undefined}
                  >
                    <Input
                      type="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Enter any password"
                      autoComplete="current-password"
                    />
                  </FormField>

                  <Box
                    p="3"
                    borderRadius="md"
                    bg="bg.subtle"
                    borderWidth="1px"
                    borderStyle="solid"
                    borderColor="border.subtle"
                  >
                    <HStack gap="2" align="center">
                      <CheckCircleIcon size="sm" />
                      <Text size="xs" tone="secondary">
                        Stores <Code>token</Code> in <Code>sessionStorage</Code> for authenticated access.
                      </Text>
                    </HStack>
                  </Box>
                </VStack>
              </CardBody>

              <CardFooter>
                <Button type="submit" variant="solid" size="md" fullWidth>
                  Sign In
                </Button>
              </CardFooter>
            </form>
          </Card>
        </Box>
      </Flex>
    </Flex>
  );
}
