import { useEffect, useState } from 'react';
import { Box, Flex, HStack, VStack } from '@plainsightai/bbox/layout';
import { Badge, Button, Code, Heading, Text } from '@plainsightai/bbox/atoms';
import { Card, CardBody, CardHeader } from '@plainsightai/bbox/molecules';
import { CheckCircleIcon, MonitorIcon, PlusIcon } from '@plainsightai/bbox/icons';
import {
  COUNTER_EVENT_NAME,
  OP_COUNTER_KEY,
  incrementCounter,
  readCounter,
  type CounterUpdateDetail,
} from '../utils/counters';
import { readSessionToken } from '../context/AuthContext';

export interface OperatorProps {
  count?: number;
  onCountChange?: (nextCount: number) => void;
}

export function Operator({ count: controlledCount, onCountChange }: OperatorProps) {
  const [localCount, setLocalCount] = useState<number>(() => readCounter(OP_COUNTER_KEY));
  const [token, setToken] = useState<string | null>(() => readSessionToken());

  const displayCount = controlledCount !== undefined ? controlledCount : localCount;

  useEffect(() => {
    const handleCounterUpdate = (event: Event) => {
      const detail = (event as CustomEvent<CounterUpdateDetail>).detail;
      if (detail?.key === OP_COUNTER_KEY) {
        setLocalCount(detail.value);
      }
    };

    const handleAuthOrStorage = () => {
      setLocalCount(readCounter(OP_COUNTER_KEY));
      setToken(readSessionToken());
    };

    window.addEventListener(COUNTER_EVENT_NAME, handleCounterUpdate);
    window.addEventListener('storage', handleAuthOrStorage);
    window.addEventListener('modfed:auth-change', handleAuthOrStorage);
    return () => {
      window.removeEventListener(COUNTER_EVENT_NAME, handleCounterUpdate);
      window.removeEventListener('storage', handleAuthOrStorage);
      window.removeEventListener('modfed:auth-change', handleAuthOrStorage);
    };
  }, []);

  const handleAddCount = () => {
    const next = incrementCounter(OP_COUNTER_KEY);
    setLocalCount(next);
    onCountChange?.(next);
  };

  return (
    <Box w="100%" maxW="900px" mx="auto">
      <Card variant="elevated" padding="lg">
        <CardHeader>
          <Flex
            justify="space-between"
            align={{ base: 'flex-start', sm: 'center' }}
            direction={{ base: 'column', sm: 'row' }}
            gap="3"
          >
            <HStack gap="3" align="center">
              <MonitorIcon size="lg" />
              <Heading as="h1" size="2xl">
                Operator View
              </Heading>
            </HStack>
            <Badge tone="info" size="md">
              Operator ({displayCount})
            </Badge>
          </Flex>
        </CardHeader>

        <CardBody>
          <VStack align="flex-start" gap="5" pt="2">
            <Text size="md" tone="secondary">
              This component (<Code>Operator.tsx</Code>) is exposed from <Code>operator-app</Code> via
              Module Federation and shared seamlessly between the standalone site and{' '}
              <Code>main-app</Code>.
            </Text>

            <Box
              p="4"
              w="100%"
              borderRadius="md"
              bg="bg.subtle"
              borderWidth="1px"
              borderStyle="solid"
              borderColor="border.subtle"
            >
              <VStack align="flex-start" gap="2">
                <Text size="xs" weight="semibold" tone="muted">
                  CURRENT OPERATOR COUNT
                </Text>
                <Heading as="h2" size="3xl" tone="accent">
                  {displayCount}
                </Heading>
              </VStack>
            </Box>

            <Button
              variant="solid"
              size="lg"
              leftIcon={<PlusIcon size="sm" />}
              onClick={handleAddCount}
            >
              Add Operator Count
            </Button>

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
                  Session Token Verified (<Code>sessionStorage.token</Code>):{' '}
                  <Code>{token ? `${token.slice(0, 24)}...` : 'None'}</Code>
                </Text>
              </HStack>
            </Box>
          </VStack>
        </CardBody>
      </Card>
    </Box>
  );
}

export default Operator;
