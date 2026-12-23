import { BellIcon, HouseIcon, UserIcon } from '@phosphor-icons/react'
import { Link, useLocation, useNavigate } from '@tanstack/react-router'
import {
  AppShell,
  AppShellBackButton,
  AppShellMain,
  AppShellMainBody,
  AppShellMainHeader,
  AppShellNav,
  AppShellNotifications,
  AppShellSearch,
  AppShellSidebar,
  AppShellSidebarContent,
  AppShellSidebarFooter,
  AppShellSidebarHeader,
  AppShellUserMenu,
  AppShellWorkspaceSwitcher,
  type ShellSettings,
  Text,
} from '@tc96/ui/web'
import type { ReactNode } from 'react'
import { formatInstant } from '../domain/format.ts'
import { workspaceKindLabels } from '../vocabulary.ts'
import { navigation, navigationAt, settingsNavigation } from './navigation.tsx'
import { useNotifications } from './notifications.ts'
import { useChangeWorkspace, useSession, useSignOut } from './session.tsx'
import { useTheme } from './theme.tsx'
import { shellLabels } from '../texts/shell.ts'

const searchable = [...navigation, ...settingsNavigation]

const isSettings = (path: string) =>
  path === '/settings' || path.startsWith('/settings/')

interface AppFrameProps {
  children: ReactNode
  parent?: { href: string; label: string }
  title?: string
}

export function AppFrame({ children, parent, title }: Readonly<AppFrameProps>) {
  const path = useLocation({ select: (location) => location.pathname })
  const settings: ShellSettings | null = isSettings(path)
    ? {
        backHref: '/overview',
        navigation: navigationAt(settingsNavigation, path),
      }
    : null

  return (
    <AppShell labels={shellLabels} renderLink={(href) => <Link to={href} />}>
      <AppShellSidebar variant="inset">
        <AppShellSidebarHeader>
          <header className="flex flex-col gap-2">
            {settings ? (
              <AppShellBackButton settings={settings} />
            ) : (
              <WorkspaceHeader pageAbove={parent?.href} />
            )}
          </header>
        </AppShellSidebarHeader>
        <AppShellSidebarContent>
          {settings ? (
            <AppShellNav groups={settings.navigation} level="settings" />
          ) : (
            <AppShellNav groups={navigationAt(navigation, path)} />
          )}
        </AppShellSidebarContent>
        {settings ? null : (
          <AppShellSidebarFooter>
            <UserMenu />
          </AppShellSidebarFooter>
        )}
      </AppShellSidebar>
      <AppShellMain>
        <AppShellMainHeader
          breadcrumbs={[
            ...(parent ? [parent] : []),
            ...(title ? [{ label: title }] : []),
          ]}
        >
          <Notifications />
        </AppShellMainHeader>
        <AppShellMainBody scrollArea={false}>
          {title ? <h1 className="sr-only">{title}</h1> : null}
          {children}
        </AppShellMainBody>
      </AppShellMain>
    </AppShell>
  )
}

function Failure({ error }: Readonly<{ error: Error | null }>) {
  return error ? (
    <Text foreground="destructive" role="alert" size="sm">
      {error.message}
    </Text>
  ) : null
}

function WorkspaceHeader({ pageAbove }: Readonly<{ pageAbove?: string }>) {
  const navigate = useNavigate()
  const changeWorkspace = useChangeWorkspace()
  const { organization, workspaceId, workspaces } = useSession()

  return (
    <>
      <AppShellWorkspaceSwitcher
        onWorkspaceChange={async (id) => {
          // The record on screen belongs to the workspace the person is leaving.
          if (pageAbove) await navigate({ to: pageAbove })
          changeWorkspace.mutate(id)
        }}
        workspaceId={workspaceId}
        workspaces={workspaces.map(({ id, kind, name }) => ({
          description: `${workspaceKindLabels[kind]} · ${organization.name}`,
          id,
          logo:
            kind === 'home' ? (
              <HouseIcon aria-hidden="true" />
            ) : (
              <UserIcon aria-hidden="true" />
            ),
          name,
        }))}
      />
      <Failure error={changeWorkspace.error} />
      <AppShellSearch
        groups={searchable}
        onNavigate={(href) => void navigate({ to: href })}
      />
    </>
  )
}

function UserMenu() {
  const navigate = useNavigate()
  const signOut = useSignOut()
  const { person } = useSession()
  const { setTheme, theme } = useTheme()

  return (
    <>
      <Failure error={signOut.error} />
      <AppShellUserMenu
        onSignOut={() => signOut.mutate()}
        onThemeChange={setTheme}
        theme={theme}
        user={{ email: person.email, name: person.name }}
        userActions={[
          {
            icon: <UserIcon aria-hidden="true" />,
            label: 'Perfil',
            onSelect: () => void navigate({ to: '/settings/profile' }),
          },
          {
            icon: <BellIcon aria-hidden="true" />,
            label: 'Todas as notificações',
            onSelect: () => void navigate({ to: '/notifications' }),
          },
        ]}
      />
    </>
  )
}

function Notifications() {
  const { today } = useSession()
  const { error, markAllRead, open, query } = useNotifications()
  if (!query.data) return null

  return (
    <>
      <Failure error={error} />
      <AppShellNotifications
        notifications={query.data.map(
          ({ createdAt, description, id, read, title }) => ({
            description,
            id,
            time: formatInstant(createdAt, today),
            title,
            unread: !read,
          }),
        )}
        onMarkAllRead={markAllRead}
        onNotificationSelect={(id) => {
          const chosen = query.data.find((candidate) => candidate.id === id)
          if (chosen) open(chosen)
        }}
      />
    </>
  )
}
