import { Link, useNavigate } from 'react-router-dom';
import { Box, Flex, HStack, SimpleGrid, VStack } from '@plainsightai/bbox/layout';
import { Badge, Button, Code, Heading, Text } from '@plainsightai/bbox/atoms';
import { Card, CardBody, CardFooter, CardHeader } from '@plainsightai/bbox/molecules';
import {
  ActivityIcon,
  CheckCircleIcon,
  ChevronRightIcon,
  GridIcon,
  MonitorIcon,
} from '@plainsightai/bbox/icons';
import { useAuth } from '../context/AuthContext';

export interface HubProps {
  opCount: number;
  diagCount: number;
}

export function Hub({ opCount, diagCount }: HubProps) {
  const navigate = useNavigate();
  const { token, username } = useAuth();

  return (
    <VStack align="stretch" gap="6" w="100%" maxW="1000px" mx="auto">
      <Card variant="elevated" padding="lg">
        <CardHeader>
          <Flex
            justify="space-between"
            align={{ base: 'flex-start', sm: 'center' }}
            direction={{ base: 'column', sm: 'row' }}
            gap="3"
          >
            <HStack gap="3" align="center">
              <GridIcon size="lg" />
              <Heading as="h1" size="2xl">
                Home of the Hub!!!
              </Heading>
            </HStack>
            <Badge tone="success" size="md">
              Host Shell Active
            </Badge>
          </Flex>
        </CardHeader>

        <CardBody>
          <VStack align="flex-start" gap="4" pt="2">
            <Text size="md" tone="secondary">
              Welcome to the Plainsight Module Federation Host (<Code>main-app</Code>). From here,
              you can navigate to federated remote modules hosted by <Code>operator-app</Code> and{' '}
              <Code>diagnostics-app</Code> while sharing authentication (<Code>sessionStorage</Code>
              ), BBOX theme state, and live counter telemetry.
            </Text>

            <HStack gap="4" flexWrap="wrap">
              <Link
                to="/operator"
                style={{
                  color: 'var(--bbox-colors-text-accent)',
                  fontWeight: 600,
                  textDecoration: 'underline',
                }}
              >
                Go to Operator
              </Link>
              <Link
                to="/diagnostics"
                style={{
                  color: 'var(--bbox-colors-text-accent)',
                  fontWeight: 600,
                  textDecoration: 'underline',
                }}
              >
                Go to Diagnostics
              </Link>
            </HStack>

            <Box
              p="3"
              w="100%"
              borderRadius="md"
              bg="bg.subtle"
              borderWidth="1px"
              borderStyle="solid"
              borderColor="border.subtle"
            >
              <HStack gap="2" align="center" flexWrap="wrap">
                <CheckCircleIcon size="sm" />
                <Text size="xs" tone="secondary">
                  Authenticated as <Code>{username}</Code> | <Code>sessionStorage.token</Code>:{' '}
                  <Code>{token ? `${token.slice(0, 24)}...` : 'None'}</Code>
                </Text>
              </HStack>
            </Box>
          </VStack>
        </CardBody>
      </Card>

      <SimpleGrid columns={{ base: 1, md: 2 }} gap="6">
        <Card variant="outline" padding="lg">
          <CardHeader>
            <HStack justify="space-between" align="center">
              <HStack gap="2.5" align="center">
                <MonitorIcon size="md" />
                <Heading as="h2" size="lg">
                  Operator
                </Heading>
              </HStack>
              <Badge tone="info" size="md">
                Operator ({opCount})
              </Badge>
            </HStack>
          </CardHeader>
          <CardBody>
            <Text size="sm" tone="secondary">
              Federated remote module from <Code>operator-app</Code> (<Code>operator_app/Operator</Code>
              ). Incrementing the Operator count updates both the remote view and the Main App
              Topbar badge.
            </Text>
          </CardBody>
          <CardFooter>
            <Button
              variant="solid"
              size="md"
              rightIcon={<ChevronRightIcon size="sm" />}
              onClick={() => navigate('/operator')}
            >
              Open Operator
            </Button>
          </CardFooter>
        </Card>

        <Card variant="outline" padding="lg">
          <CardHeader>
            <HStack justify="space-between" align="center">
              <HStack gap="2.5" align="center">
                <ActivityIcon size="md" />
                <Heading as="h2" size="lg">
                  Diagnostics
                </Heading>
              </HStack>
              <Badge tone="telemetry" size="md">
                Diagnostics ({diagCount})
              </Badge>
            </HStack>
          </CardHeader>
          <CardBody>
            <Text size="sm" tone="secondary">
              Federated remote module from <Code>diagnostics-app</Code> (
              <Code>diagnostics_app/Diagnostics</Code>). Incrementing the Diagnostics count updates
              both the remote view and the Main App Topbar badge.
            </Text>
          </CardBody>
          <CardFooter>
            <Button
              variant="solid"
              size="md"
              rightIcon={<ChevronRightIcon size="sm" />}
              onClick={() => navigate('/diagnostics')}
            >
              Open Diagnostics
            </Button>
          </CardFooter>
        </Card>
      </SimpleGrid>
    </VStack>
  );
}

export default Hub;
