import type { Decorator } from '@storybook/react-vite'
import {
  AppShellCollapsibleSidebar,
  type ShellBreadcrumbItem,
  type ShellNavGroup,
} from '../shell/app-shell-collapsible-sidebar'
import type { ReactNode } from 'react'
import {
  shellNavigation,
  shellUser,
  shellUserActions,
  shellWorkspaces,
} from '../shell/fixtures/shell-data'

const navigationFor = (href: string): ShellNavGroup[] =>
  shellNavigation.map((group) => ({
    ...group,
    items: group.items.map((item) => ({
      ...item,
      active: item.href === href,
      items: item.items?.map((sub) => ({ ...sub, active: sub.href === href })),
    })),
  }))

export interface AppShellPage {
  breadcrumbs: ShellBreadcrumbItem[]
  href: string
  padded?: boolean
  scrollArea?: boolean
}

interface AppShellFrameProps extends AppShellPage {
  children: ReactNode
}

function AppShellFrame({
  breadcrumbs,
  children,
  href,
  padded,
  scrollArea,
}: Readonly<AppShellFrameProps>) {
  return (
    <AppShellCollapsibleSidebar
      breadcrumbs={[{ href: '/', label: 'Risine CRM' }, ...breadcrumbs]}
      navigation={navigationFor(href)}
      padded={padded}
      scrollArea={scrollArea}
      user={shellUser}
      userActions={shellUserActions}
      workspaceId="risine"
      workspaces={shellWorkspaces}
    >
      {children}
    </AppShellCollapsibleSidebar>
  )
}

export const withAppShell =
  (page: AppShellPage): Decorator =>
  (Story) => (
    <AppShellFrame {...page}>
      <Story />
    </AppShellFrame>
  )

export const appShellDocs = { height: '42rem', inline: false }
