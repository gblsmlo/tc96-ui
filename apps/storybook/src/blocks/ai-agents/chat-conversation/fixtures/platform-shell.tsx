import {
  ChartBarIcon,
  ChatsIcon,
  GearIcon,
  UsersIcon,
  WalletIcon,
} from '@phosphor-icons/react'
import {
  AppShell,
  AppShellMain,
  AppShellMainBody,
  AppShellMainHeader,
  AppShellNav,
  AppShellSidebar,
  AppShellSidebarContent,
  AppShellSidebarHeader,
  AppShellWorkspaceSwitcher,
  type ShellNavGroup,
} from '@tc96/patterns'
import type { ReactNode } from 'react'
import { appShellPtBr } from '../../../../patterns/app-shell/fixtures/app-shell-texts.ts'

const navigation: ShellNavGroup[] = [
  {
    items: [
      {
        active: true,
        href: '#conversas',
        icon: <ChatsIcon aria-hidden="true" />,
        title: 'Copiloto',
      },
      {
        href: '#relatorios',
        icon: <ChartBarIcon aria-hidden="true" />,
        title: 'Relatórios',
      },
      {
        href: '#financeiro',
        icon: <WalletIcon aria-hidden="true" />,
        title: 'Financeiro',
      },
      {
        href: '#clientes',
        icon: <UsersIcon aria-hidden="true" />,
        title: 'Clientes',
      },
      {
        href: '#configuracoes',
        icon: <GearIcon aria-hidden="true" />,
        title: 'Configurações',
      },
    ],
  },
]

/** The admin around the page: the block takes the height of the content area and scrolls by itself. */
export function PlatformShell({
  children,
  page,
}: Readonly<{ children: ReactNode; page: string }>) {
  return (
    <AppShell {...appShellPtBr}>
      <AppShellSidebar>
        <AppShellSidebarHeader>
          <AppShellWorkspaceSwitcher
            workspaceId="north"
            workspaces={[
              { description: 'Plano anual', id: 'north', name: 'Equipe Norte' },
            ]}
          />
        </AppShellSidebarHeader>
        <AppShellSidebarContent>
          <AppShellNav groups={navigation} />
        </AppShellSidebarContent>
      </AppShellSidebar>
      <AppShellMain>
        <AppShellMainHeader
          breadcrumbs={[
            { href: '#conversas', label: 'Copiloto' },
            { label: page },
          ]}
        />
        <AppShellMainBody padded={false} scrollArea={false}>
          {children}
        </AppShellMainBody>
      </AppShellMain>
    </AppShell>
  )
}
