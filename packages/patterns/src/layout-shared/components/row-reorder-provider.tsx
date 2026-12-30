'use client'

import { type ReactNode, useEffect } from 'react'
import { useOnDemand } from '../hooks/use-on-demand'
import type { RowDragAnnouncements, RowMove } from '../lib/row-reorder'
import { rowDrag } from './row-drag-part'

export interface ActiveRowReorderProviderProps {
  announcements?: RowDragAnnouncements
  children: ReactNode
  getCollectionIndexes: () => readonly number[]
  indexByRowId: ReadonlyMap<string, number>
  onRowMove?: (move: RowMove) => void
  rowIds: readonly string[]
}

export interface RowReorderProviderProps extends ActiveRowReorderProviderProps {
  active: boolean
}

/** Lets the rows inside be dragged while `active`. Until the code that drags is here the rows show with their handles disabled. */
export function RowReorderProvider({
  active,
  children,
  ...props
}: RowReorderProviderProps): ReactNode {
  const drag = useOnDemand(rowDrag)
  useEffect(() => {
    if (active) rowDrag.request()
  }, [active])

  if (!active || drag === null) return children

  return (
    <drag.ActiveRowReorderProvider {...props}>
      {children}
    </drag.ActiveRowReorderProvider>
  )
}
