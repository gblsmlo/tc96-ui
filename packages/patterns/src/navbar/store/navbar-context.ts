import { createContext, useContext } from 'react'
import type { NavbarLabels, NavbarRenderLink } from '../core'

export interface NavbarContextValue {
  labels: NavbarLabels
  renderLink: NavbarRenderLink
}

export const NavbarContext = createContext<NavbarContextValue | undefined>(
  undefined,
)

export function useNavbarContext(component: string): NavbarContextValue {
  const context = useContext(NavbarContext)
  if (!context) throw new Error(`${component} must be used inside a Navbar.`)
  return context
}
