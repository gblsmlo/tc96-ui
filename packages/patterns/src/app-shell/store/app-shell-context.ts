import { createContext, useContext } from 'react'
import type { ShellLabels, ShellRenderLink } from '../core'

export interface AppShellContextValue {
  labels: ShellLabels
  layout: 'single' | 'rail'
  renderLink: ShellRenderLink
}

export const AppShellContext = createContext<AppShellContextValue | undefined>(
  undefined,
)

export function useAppShellContext(component: string): AppShellContextValue {
  const context = useContext(AppShellContext)
  if (!context) throw new Error(`${component} must be used inside an AppShell.`)
  return context
}
