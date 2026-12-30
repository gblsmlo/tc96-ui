import { createContext } from 'react'

export type PageActionsPlacement = 'breadcrumb' | 'end'

export interface PageActionsContextValue {
  /** The places of the main header, `null` until the header mounts. */
  slots: Readonly<Record<PageActionsPlacement, HTMLElement | null>>
  setSlot: (
    placement: PageActionsPlacement,
    element: HTMLElement | null,
  ) => void
}

/** `undefined` outside an `AppShell`. */
export const PageActionsContext = createContext<
  PageActionsContextValue | undefined
>(undefined)
