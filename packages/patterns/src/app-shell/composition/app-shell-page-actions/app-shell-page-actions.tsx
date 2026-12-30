'use client'

import { type ReactNode, useContext } from 'react'
import { createPortal } from 'react-dom'
import {
  PageActionsContext,
  type PageActionsPlacement,
} from '../../store/page-actions-context'

export interface AppShellPageActionsProps {
  /** The actions of the page, such as a menu or its main button. */
  children?: ReactNode
  /** Where they sit in the `AppShellMainHeader`: at its `end`, or right after the `breadcrumb`. Defaults to `end`. */
  placement?: PageActionsPlacement
}

/**
 * The actions of a page, written in the page and drawn in the main header of the shell. They keep the state and the context of the page, and leave the header with it.
 * Outside an `AppShell` they are drawn where they are written, so a page also works alone. On the server they are not drawn: the header receives them once it mounts.
 */
export function AppShellPageActions({
  children,
  placement = 'end',
}: Readonly<AppShellPageActionsProps>): ReactNode {
  const context = useContext(PageActionsContext)
  if (context === undefined)
    return <div className="flex items-center justify-end gap-2">{children}</div>
  const slot = context.slots[placement]
  return slot === null ? null : createPortal(children, slot)
}
