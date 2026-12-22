import type {
  ShellAction,
  ShellBreadcrumbItem,
  ShellLabels,
  ShellNavGroup,
  ShellRenderLink,
  ShellSettings,
  ShellTheme,
  ShellUser,
  ShellWorkspace,
} from '@tc96/patterns/app-shell/core'
import type { ReactNode } from 'react'

export interface AppShellBaseProps {
  /** Content at the end of the header, usually buttons. */
  actions?: ReactNode
  /**
   * Breadcrumb after the sidebar trigger; the last item is the current page and the others collapse below `md`.
   */
  breadcrumbs?: ShellBreadcrumbItem[]
  /** The page content, rendered in the inset beside the sidebar. */
  children?: ReactNode
  /**
   * Initial open state of the sidebar when `open` is not controlled. The app reads the `sidebar_state` cookie to set it.
   */
  defaultOpen?: boolean
  /**
   * Overrides the texts of the shell; every visible or accessible text has a pt-BR default.
   */
  labels?: Partial<ShellLabels>
  /**
   * Navigation groups of the sidebar; an item with `items` opens a collapsible sub-list.
   */
  navigation: ShellNavGroup[]
  /** Called when the sidebar opens or collapses. */
  onOpenChange?: (open: boolean) => void
  /**
   * Called by the sign out action of the account menu; without it the action is not rendered.
   */
  onSignOut?: () => void
  /**
   * Called with the theme picked in the account menu; without it the theme group is not rendered.
   */
  onThemeChange?: (theme: ShellTheme) => void
  /** Called with the workspace id picked in the switcher. */
  onWorkspaceChange?: (workspaceId: string) => void
  /** Controlled open state of the sidebar. */
  open?: boolean
  /** Pads the content area. */
  padded?: boolean
  /** Wraps the content in a scroll area. */
  scrollArea?: boolean
  /**
   * Renders every link (navigation, sub items, breadcrumb) so the app router owns navigation; defaults to a plain anchor.
   */
  renderLink?: ShellRenderLink
  /**
   * Turns the sidebar into the settings level: a back action on top and the settings menu in place of the workspace switcher, navigation and account menu.
   */
  settings?: ShellSettings
  /**
   * The current theme, shown as selected in the account menu. The shell never applies a theme itself.
   */
  theme?: ShellTheme
  /** The signed-in person, shown in the account menu. */
  user: ShellUser
  /** Extra items of the account menu. */
  userActions?: ShellAction[]
  /** Id of the current workspace. */
  workspaceId: string
  /** The workspaces offered by the switcher. */
  workspaces: ShellWorkspace[]
}
