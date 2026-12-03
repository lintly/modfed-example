import { useState, type ReactNode } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Box, Flex, HStack, VStack } from '@plainsightai/bbox/layout';
import { Badge, Button, IconButton, Overlay, Text, Tooltip } from '@plainsightai/bbox/atoms';
import { ColorModeToggle } from '@plainsightai/bbox/molecules';
import {
  ActivityIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  GridIcon,
  LogOutIcon,
  MenuIcon,
  MonitorIcon,
  PlainsightLogo,
} from '@plainsightai/bbox/icons';
import { useAuth } from '../context/AuthContext';

export interface MainLayoutProps {
  opCount: number;
  diagCount: number;
  children: ReactNode;
}

interface NavItemConfig {
  key: string;
  label: string;
  path: string;
  icon: ReactNode;
}

const NAV_ITEMS: ReadonlyArray<NavItemConfig> = [
  {
    key: 'hub',
    label: 'Hub',
    path: '/hub',
    icon: <GridIcon size="md" />,
  },
  {
    key: 'operator',
    label: 'Operator',
    path: '/operator',
    icon: <MonitorIcon size="md" />,
  },
  {
    key: 'diagnostics',
    label: 'Diagnostics',
    path: '/diagnostics',
    icon: <ActivityIcon size="md" />,
  },
];

export function MainLayout({ opCount, diagCount, children }: MainLayoutProps) {
  const { logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login', { replace: true });
  };

  const handleNavigate = (path: string) => {
    navigate(path);
    setMobileMenuOpen(false);
  };

  return (
    <Flex direction="column" h="100vh" w="100%" bg="bg.canvas" color="text.primary" overflow="hidden">
      {/* Topbar: height of 50px */}
      <Flex
        as="header"
        h="50px"
        minH="50px"
        maxH="50px"
        px={{ base: '2.5', md: '4' }}
        align="center"
        justify="space-between"
        bg="bg.header"
        borderBottomWidth="1px"
        borderBottomStyle="solid"
        borderColor="border.subtle"
        flexShrink={0}
        zIndex={20}
        gap="2"
      >
        {/* Far left: Mobile menu button (small screens) + Plainsight logo from BBOX */}
        <HStack gap="2.5" align="center" minW="0" flexShrink={0}>
          <Box display={{ base: 'inline-flex', md: 'none' }}>
            <IconButton
              aria-label="Toggle navigation menu"
              variant="ghost"
              size="sm"
              icon={<MenuIcon size="sm" />}
              onClick={() => setMobileMenuOpen((prev) => !prev)}
            />
          </Box>
          <Box
            onClick={() => handleNavigate('/hub')}
            style={{ cursor: 'pointer', display: 'inline-flex', alignItems: 'center' }}
          >
            <PlainsightLogo height={26} />
          </Box>
        </HStack>

        {/* Center / Right: 2 BBOX Badges + ColorModeToggle + Far Right Logout Button */}
        <HStack gap={{ base: '1.5', sm: '2.5', md: '3' }} align="center" flexShrink={0}>
          <Badge tone="info" size="sm">
            Operator ({opCount})
          </Badge>
          <Badge tone="telemetry" size="sm">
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

      {/* Body below Topbar: Left Nav + Main Viewport */}
      <Flex flex="1" minH="0" w="100%" position="relative" overflow="hidden">
        {/* Mobile Overlay when drawer is open on mobile */}
        {mobileMenuOpen && (
          <Box display={{ base: 'block', md: 'none' }}>
            <Overlay fixed aria-hidden="true" onClick={() => setMobileMenuOpen(false)} />
          </Box>
        )}

        {/* Left Nav: expands to max-width '250px' and collapses to '50px' */}
        <Box
          as="aside"
          aria-label="Main Navigation"
          bg="bg.header"
          borderRightWidth="1px"
          borderRightStyle="solid"
          borderColor="border.subtle"
          display={{ base: mobileMenuOpen ? 'flex' : 'none', md: 'flex' }}
          position={{ base: 'fixed', md: 'relative' }}
          top={{ base: '50px', md: '0' }}
          bottom="0"
          left="0"
          zIndex={{ base: 30, md: 10 }}
          flexShrink={0}
          style={{
            width: mobileMenuOpen ? '250px' : collapsed ? '50px' : '250px',
            maxWidth: mobileMenuOpen ? '250px' : collapsed ? '50px' : '250px',
            minWidth: mobileMenuOpen ? '250px' : collapsed ? '50px' : '250px',
            transition: 'width 0.2s ease, max-width 0.2s ease, min-width 0.2s ease',
            flexDirection: 'column',
          }}
        >
          {/* Expand / Collapse toggle header inside Left Nav */}
          <Flex
            align="center"
            justify={collapsed && !mobileMenuOpen ? 'center' : 'space-between'}
            px={collapsed && !mobileMenuOpen ? '0' : '3'}
            py="2.5"
            borderBottomWidth="1px"
            borderBottomStyle="solid"
            borderColor="border.subtle"
          >
            {(!collapsed || mobileMenuOpen) && (
              <Text size="xs" weight="semibold" tone="muted" truncate>
                NAVIGATION
              </Text>
            )}
            <Box display={{ base: 'none', md: 'inline-flex' }}>
              <IconButton
                aria-label={collapsed ? 'Expand left navigation' : 'Collapse left navigation'}
                variant="ghost"
                size="sm"
                icon={
                  collapsed ? <ChevronRightIcon size="sm" /> : <ChevronLeftIcon size="sm" />
                }
                onClick={() => setCollapsed((prev) => !prev)}
              />
            </Box>
            <Box display={{ base: 'inline-flex', md: 'none' }}>
              <IconButton
                aria-label="Close navigation menu"
                variant="ghost"
                size="sm"
                icon={<ChevronLeftIcon size="sm" />}
                onClick={() => setMobileMenuOpen(false)}
              />
            </Box>
          </Flex>

          {/* Navigation Items: Hub, Operator, Diagnostics */}
          <VStack as="nav" gap="1.5" p={collapsed && !mobileMenuOpen ? '1.5' : '2.5'} align="stretch" flex="1">
            {NAV_ITEMS.map((item) => {
              const isActive =
                location.pathname === item.path ||
                location.pathname.startsWith(`${item.path}/`);
              const isIconOnly = collapsed && !mobileMenuOpen;

              const buttonNode = (
                <button
                  key={item.key}
                  type="button"
                  aria-current={isActive ? 'page' : undefined}
                  aria-label={item.label}
                  onClick={() => handleNavigate(item.path)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: isIconOnly ? 'center' : 'flex-start',
                    gap: '12px',
                    width: '100%',
                    height: '40px',
                    padding: isIconOnly ? '0' : '0 12px',
                    borderRadius: '6px',
                    border: 'none',
                    borderLeft: isActive
                      ? '3px solid var(--bbox-colors-btn-primary-bg)'
                      : '3px solid transparent',
                    backgroundColor: isActive
                      ? 'var(--bbox-colors-bg-subpanel)'
                      : 'transparent',
                    color: isActive
                      ? 'var(--bbox-colors-text-primary)'
                      : 'var(--bbox-colors-text-secondary)',
                    fontWeight: isActive ? 600 : 500,
                    fontSize: '14px',
                    cursor: 'pointer',
                    overflow: 'hidden',
                    whiteSpace: 'nowrap',
                    transition: 'background-color 0.15s ease, color 0.15s ease',
                  }}
                >
                  <span
                    aria-hidden="true"
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                      color: isActive
                        ? 'var(--bbox-colors-text-accent)'
                        : 'inherit',
                    }}
                  >
                    {item.icon}
                  </span>
                  {!isIconOnly && (
                    <span
                      style={{
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                        whiteSpace: 'nowrap',
                      }}
                    >
                      {item.label}
                    </span>
                  )}
                </button>
              );

              if (isIconOnly) {
                return (
                  <Tooltip key={item.key} content={item.label}>
                    {buttonNode}
                  </Tooltip>
                );
              }

              return buttonNode;
            })}
          </VStack>
        </Box>

        {/* Main Viewport */}
        <Box as="main" flex="1" minW="0" p={{ base: '4', md: '8' }} overflowY="auto">
          {children}
        </Box>
      </Flex>
    </Flex>
  );
}

export default MainLayout;
