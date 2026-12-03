import { Component, type ErrorInfo, type ReactNode } from 'react';
import { Box, HStack, VStack } from '@plainsightai/bbox/layout';
import { Badge, Button, Code, Heading, Text } from '@plainsightai/bbox/atoms';
import { Card, CardBody, CardFooter, CardHeader } from '@plainsightai/bbox/molecules';
import { AlertTriangleIcon, RefreshIcon } from '@plainsightai/bbox/icons';

interface RemoteModuleBoundaryProps {
  remoteName: string;
  remoteUrl: string;
  children: ReactNode;
}

interface RemoteModuleBoundaryState {
  hasError: boolean;
  error: Error | null;
}

export class RemoteModuleBoundary extends Component<
  RemoteModuleBoundaryProps,
  RemoteModuleBoundaryState
> {
  state: RemoteModuleBoundaryState = {
    hasError: false,
    error: null,
  };

  static getDerivedStateFromError(error: Error): RemoteModuleBoundaryState {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error(`[ModFed] Failed to load remote module "${this.props.remoteName}":`, error, info);
  }

  handleRetry = () => {
    this.setState({ hasError: false, error: null });
    window.location.reload();
  };

  render() {
    if (this.state.hasError) {
      return (
        <Box w="100%" maxW="720px" mx="auto">
          <Card variant="outline" status="danger" padding="lg">
            <CardHeader>
              <HStack justify="space-between" align="center" flexWrap="wrap" gap="2">
                <HStack gap="2.5" align="center">
                  <AlertTriangleIcon size="md" />
                  <Heading as="h2" size="lg">
                    Remote Module Unavailable: {this.props.remoteName}
                  </Heading>
                </HStack>
                <Badge tone="danger" size="sm">
                  Fault Isolated
                </Badge>
              </HStack>
            </CardHeader>
            <CardBody>
              <VStack align="flex-start" gap="3">
                <Text size="sm" tone="secondary">
                  The host application (<Code>main-app</Code>) caught an error loading the federated
                  module from <Code>{this.props.remoteUrl}</Code>. Ensure the remote site is running
                  and try again.
                </Text>
                {this.state.error?.message && (
                  <Code>{this.state.error.message}</Code>
                )}
              </VStack>
            </CardBody>
            <CardFooter>
              <Button
                variant="solid"
                size="sm"
                leftIcon={<RefreshIcon size="xs" />}
                onClick={this.handleRetry}
              >
                Retry Loading Module
              </Button>
            </CardFooter>
          </Card>
        </Box>
      );
    }

    return this.props.children;
  }
}
