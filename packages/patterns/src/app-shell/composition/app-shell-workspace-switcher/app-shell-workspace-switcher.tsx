'use client'

import { CaretUpDownIcon } from '@phosphor-icons/react'
import { getInitials } from '@tc96/core/helpers/initials'
import { IconFrame } from '@tc96/primitives/icon-frame'
import {
  Menu,
  MenuGroup,
  MenuGroupLabel,
  MenuPopup,
  MenuRadioGroup,
  MenuRadioItem,
  MenuTrigger,
} from '@tc96/primitives/menu'
import {
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from '@tc96/primitives/sidebar'
import type { ReactElement } from 'react'
import type { ShellWorkspace } from '../../core'
import { useAppShellContext } from '../../store/app-shell-context'

interface WorkspaceLogoProps {
  /**
   * The workspace whose logo is shown; without a `logo` the first letter of its name shows.
   */
  workspace: ShellWorkspace
}

/** The logo of a workspace, or the first letter of its name. */
function WorkspaceLogo({
  workspace,
}: Readonly<WorkspaceLogoProps>): ReactElement {
  return (
    <IconFrame
      aria-hidden
      className="size-8 bg-sidebar-primary text-sidebar-primary-foreground text-sm"
      shape="rounded"
    >
      {workspace.logo ?? getInitials(workspace.name, 1)}
    </IconFrame>
  )
}

export interface AppShellWorkspaceSwitcherProps {
  /** Renders the trigger as the logo only. */
  compact?: boolean
  /** Called with the workspace id picked. */
  onWorkspaceChange?: (workspaceId: string) => void
  /** Id of the current workspace. */
  workspaceId: string
  /** The workspaces offered by the menu. */
  workspaces: ShellWorkspace[]
}

/**
 * The workspace menu of the sidebar header, with one radio item per workspace.
 */
export function AppShellWorkspaceSwitcher({
  compact = false,
  onWorkspaceChange,
  workspaceId,
  workspaces,
}: Readonly<AppShellWorkspaceSwitcherProps>): ReactElement | null {
  const { labels } = useAppShellContext('AppShellWorkspaceSwitcher')
  const { isMobile } = useSidebar()
  const active =
    workspaces.find((workspace) => workspace.id === workspaceId) ??
    workspaces[0]
  if (!active) return null

  const identity = (
    <>
      <WorkspaceLogo workspace={active} />
      <span className="grid flex-1 text-start text-sm leading-tight">
        <span className="truncate font-medium">{active.name}</span>
        {active.description ? (
          <span className="truncate text-xs">{active.description}</span>
        ) : null}
      </span>
    </>
  )
  const buttonClassName = compact ? 'h-8 p-0' : undefined

  if (workspaces.length <= 1) {
    return (
      <SidebarMenu>
        <SidebarMenuItem>
          <SidebarMenuButton
            className={buttonClassName}
            render={<div />}
            size="lg"
            tooltip={
              compact ? { children: active.name, hidden: false } : undefined
            }
          >
            {identity}
          </SidebarMenuButton>
        </SidebarMenuItem>
      </SidebarMenu>
    )
  }

  return (
    <SidebarMenu>
      <SidebarMenuItem>
        <Menu>
          <MenuTrigger
            render={
              <SidebarMenuButton
                className={buttonClassName}
                size="lg"
                tooltip={
                  compact
                    ? { children: active.name, hidden: false }
                    : labels.switchWorkspace
                }
              />
            }
          >
            {identity}
            <CaretUpDownIcon aria-hidden="true" className="ms-auto" />
          </MenuTrigger>
          <MenuPopup
            align="start"
            className="min-w-56"
            side={isMobile ? 'bottom' : 'right'}
          >
            <MenuGroup>
              <MenuGroupLabel>{labels.workspaces}</MenuGroupLabel>
              <MenuRadioGroup
                onValueChange={(value) => onWorkspaceChange?.(String(value))}
                value={active.id}
              >
                {workspaces.map((workspace) => (
                  <MenuRadioItem
                    closeOnClick
                    key={workspace.id}
                    value={workspace.id}
                  >
                    {workspace.name}
                  </MenuRadioItem>
                ))}
              </MenuRadioGroup>
            </MenuGroup>
          </MenuPopup>
        </Menu>
      </SidebarMenuItem>
    </SidebarMenu>
  )
}
