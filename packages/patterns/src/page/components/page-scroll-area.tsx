import { ScrollArea } from '@tc96/primitives/scroll-area'
import type { ReactElement, ReactNode } from 'react'

/** The scroll of a page region. Its negative margin leaves room for the hover offset of the record rows, so no horizontal scrollbar appears. */
export function PageScrollArea({
  children,
}: Readonly<{ children?: ReactNode }>): ReactElement {
  return (
    <ScrollArea
      className="min-h-0 w-auto flex-1 -mx-2"
      contentProps={{ className: 'px-2' }}
    >
      {children}
    </ScrollArea>
  )
}
