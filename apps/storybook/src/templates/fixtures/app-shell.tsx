import type { Decorator } from '@storybook/react-vite'
import {
  AppShellCollapsibleSidebar,
  type ShellBreadcrumbItem,
  type ShellNavGroup,
} from '@tc96/ui/blocks/application/shell/app-shell-collapsible-sidebar'
import { type ReactNode, useState } from 'react'
import {
  shellNavigation,
  shellUser,
  shellUserActions,
  shellWorkspaces,
} from '../../blocks/application/shell/fixtures/shell-data'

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
  actionsArg?: string
  breadcrumbs: ShellBreadcrumbItem[]
  href: string
  padded?: boolean
  root?: boolean
  scrollArea?: boolean
}

interface AppShellFrameProps extends Omit<AppShellPage, 'actionsArg'> {
  children: (actionsContainer: HTMLDivElement | null) => ReactNode
  slot: boolean
}

function AppShellFrame({
  breadcrumbs,
  children,
  href,
  padded,
  root = true,
  scrollArea,
  slot,
}: Readonly<AppShellFrameProps>) {
  const [actionsContainer, setActionsContainer] =
    useState<HTMLDivElement | null>(null)
  return (
    <AppShellCollapsibleSidebar
      actions={
        slot ? (
          <div className="flex items-center gap-2" ref={setActionsContainer} />
        ) : undefined
      }
      breadcrumbs={
        root
          ? [{ href: '/', label: 'Risine CRM' }, ...breadcrumbs]
          : breadcrumbs
      }
      navigation={navigationFor(href)}
      padded={padded}
      scrollArea={scrollArea}
      user={shellUser}
      userActions={shellUserActions}
      workspaceId="risine"
      workspaces={shellWorkspaces}
    >
      {children(actionsContainer)}
    </AppShellCollapsibleSidebar>
  )
}

export const withAppShell =
  ({ actionsArg, ...page }: AppShellPage): Decorator =>
  (Story, context) => (
    <AppShellFrame {...page} slot={actionsArg !== undefined}>
      {(actionsContainer) =>
        actionsArg ? (
          <Story args={{ ...context.args, [actionsArg]: actionsContainer }} />
        ) : (
          <Story />
        )
      }
    </AppShellFrame>
  )

export const appShellDocs = { height: '42rem', inline: false }
