export * from './composition/index'
export type {
  ShellAction,
  ShellBreadcrumbItem,
  ShellLabels,
  ShellNavGroup,
  ShellNavItem,
  ShellNavSubItem,
  ShellNotification,
  ShellProject,
  ShellRenderLink,
  ShellSection,
  ShellSettings,
  ShellTheme,
  ShellUsage,
  ShellUser,
  ShellWorkspace,
} from './core'
export { defaultShellLabels, resolveShellLabels } from './core'
export type {
  ShellLocation,
  ShellLocationInput,
} from './lib/resolve-shell-location'
export { resolveShellLocation } from './lib/resolve-shell-location'
