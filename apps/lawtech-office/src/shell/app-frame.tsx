import { ScalesIcon } from '@phosphor-icons/react'
import { Link, useLocation, useNavigate } from '@tanstack/react-router'
import {
  AppShell,
  AppShellMain,
  AppShellMainBody,
  AppShellMainHeader,
  AppShellNav,
  AppShellSearch,
  AppShellSidebar,
  AppShellSidebarContent,
  AppShellSidebarFooter,
  AppShellSidebarHeader,
  AppShellUserMenu,
  AppShellWorkspaceSwitcher,
} from '@tc96/ui/web'
import type { ReactNode } from 'react'
import { navigation, navigationAt } from './navigation.tsx'
import { useTheme } from './theme.tsx'
import { shellLabels } from '../texts/shell.ts'

const workspaces = [
  {
    description: 'Contencioso cível',
    id: 'office',
    logo: <ScalesIcon aria-hidden="true" />,
    name: 'Prado Advocacia',
  },
]

const user = { email: 'helena@escritorio.example', name: 'Helena Prado' }

interface AppFrameProps {
  children: ReactNode
  parent?: { href: string; label: string }
  title?: string
}

export function AppFrame({ children, parent, title }: Readonly<AppFrameProps>) {
  const path = useLocation({ select: (location) => location.pathname })
  const navigate = useNavigate()
  const { setTheme, theme } = useTheme()

  return (
    <AppShell labels={shellLabels} renderLink={(href) => <Link to={href} />}>
      <AppShellSidebar variant="inset">
        <AppShellSidebarHeader>
          <header className="flex flex-col gap-2">
            <AppShellWorkspaceSwitcher
              workspaceId="office"
              workspaces={workspaces}
            />
            <AppShellSearch
              groups={navigation}
              onNavigate={(href) => void navigate({ to: href })}
            />
          </header>
        </AppShellSidebarHeader>
        <AppShellSidebarContent>
          <AppShellNav groups={navigationAt(path)} />
        </AppShellSidebarContent>
        <AppShellSidebarFooter>
          <AppShellUserMenu
            onThemeChange={setTheme}
            theme={theme}
            user={user}
          />
        </AppShellSidebarFooter>
      </AppShellSidebar>
      <AppShellMain>
        <AppShellMainHeader
          breadcrumbs={[
            ...(parent ? [parent] : []),
            ...(title ? [{ label: title }] : []),
          ]}
        />
        <AppShellMainBody scrollArea={false}>
          {title && !parent ? <h1 className="sr-only">{title}</h1> : null}
          {children}
        </AppShellMainBody>
      </AppShellMain>
    </AppShell>
  )
}
