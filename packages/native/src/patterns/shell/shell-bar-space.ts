import * as React from 'react'

export interface ShellBarSpace {
  /** From the bottom edge of the screen to the top of the bar. */
  height: number
  /** The part of `height` that the system bar takes. */
  inset: number
}

export const ShellBarSpaceContext = React.createContext<ShellBarSpace | null>(
  null,
)

/**
 * The height the floating bar covers at the bottom of the screen, or 0 with no such bar.
 * `ShellScreen` already leaves it free; a list that scrolls on its own adds it to the padding of its content.
 */
export function useShellBarHeight(): number {
  return React.useContext(ShellBarSpaceContext)?.height ?? 0
}
