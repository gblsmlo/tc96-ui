'use client'

import { getInitials } from '@tc96/core/helpers/initials'
import { IconFrame } from '@tc96/primitives/icon-frame'
import {
  MenuGroup,
  MenuGroupLabel,
  MenuRadioGroup,
  MenuRadioItem,
} from '@tc96/primitives/menu'
import type { ReactElement } from 'react'
import {
  ShellIdentity,
  ShellIdentityMenu,
} from '../../components/shell-identity'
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
  const active =
    workspaces.find((workspace) => workspace.id === workspaceId) ??
    workspaces[0]
  if (!active) return null

  const identity = {
    compact,
    detail: active.description,
    media: <WorkspaceLogo workspace={active} />,
    name: active.name,
  }
  if (workspaces.length <= 1) return <ShellIdentity {...identity} />

  return (
    <ShellIdentityMenu
      {...identity}
      align="start"
      compactHint={active.name}
      hint={labels.switchWorkspace}
    >
      <MenuGroup>
        <MenuGroupLabel>{labels.workspaces}</MenuGroupLabel>
        <MenuRadioGroup
          onValueChange={(value) => onWorkspaceChange?.(String(value))}
          value={active.id}
        >
          {workspaces.map((workspace) => (
            <MenuRadioItem closeOnClick key={workspace.id} value={workspace.id}>
              {workspace.name}
            </MenuRadioItem>
          ))}
        </MenuRadioGroup>
      </MenuGroup>
    </ShellIdentityMenu>
  )
}
