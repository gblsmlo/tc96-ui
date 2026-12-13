import {
  type ContainerProps,
  containerVariants,
} from '@tc96/primitives/container'
import { ScrollArea } from '@tc96/primitives/scroll-area'
import { cn } from '@tc96/utils'
import type { ReactElement, ReactNode } from 'react'

export interface PageFrameProps {
  /** The page content, in the region that takes the remaining space and scrolls when it overflows. */
  children?: ReactNode
  /** Classes merged on the root. */
  className?: string
  /** Keeps the header, content, side panel and footer inside a centered container of this maximum width. Without it the frame fills its parent. */
  container?: ContainerProps['size']
  /** Content of a `header` above the content; nothing renders when it is empty. */
  header?: ReactNode
  /**
   * The columns the header spans. `full` crosses the side panel; `content` keeps the header above the content only, so the side panel starts at the top. Defaults to `full`.
   */
  headerSpan?: 'full' | 'content'
  /** Content of a `footer` below the content; nothing renders when it is empty. */
  footer?: ReactNode
  /** Content of a panel beside the content; nothing renders when it is empty. */
  sidebar?: ReactNode
  /** The side the panel sits on. Defaults to `right`. */
  sidebarSide?: 'left' | 'right'
}

const rowTemplates = {
  both: 'grid-rows-[auto_minmax(0,1fr)_auto]',
  footer: 'grid-rows-[minmax(0,1fr)_auto]',
  header: 'grid-rows-[auto_minmax(0,1fr)]',
  none: 'grid-rows-[minmax(0,1fr)]',
} as const

const columnTemplates = {
  left: 'grid-cols-[auto_minmax(0,1fr)]',
  none: 'grid-cols-[minmax(0,1fr)]',
  right: 'grid-cols-[minmax(0,1fr)_auto]',
} as const

const scrollAreaClassName = 'min-h-0 w-auto flex-1 -mx-2'

function rowTemplate(hasHeader: boolean, hasFooter: boolean): string {
  if (hasHeader && hasFooter) return rowTemplates.both
  if (hasHeader) return rowTemplates.header
  if (hasFooter) return rowTemplates.footer
  return rowTemplates.none
}

/**
 * The main region of a page inside an app shell: optional header and footer around the content, and an optional panel beside the content.
 * It is at least as tall as its parent, so the footer sits at the bottom of the screen even when the content is short.
 * It renders no `main`, because the shell's inset already is the page's main landmark; with only `children` it is the bare content region.
 */
export function PageFrame({
  children,
  className,
  container,
  footer,
  header,
  headerSpan = 'full',
  sidebar,
  sidebarSide = 'right',
}: Readonly<PageFrameProps>): ReactElement {
  const hasHeader = Boolean(header)
  const hasFooter = Boolean(footer)
  const hasSidebar = Boolean(sidebar)
  const contentColumn =
    hasSidebar && sidebarSide === 'left' ? 'col-start-2' : 'col-start-1'
  const sidebarColumn = sidebarSide === 'left' ? 'col-start-1' : 'col-start-2'
  const contentRow = hasHeader ? 'row-start-2' : 'row-start-1'
  const sidebarRows =
    hasHeader && headerSpan === 'content' ? 'row-[1/3]' : contentRow

  return (
    <div
      className={cn(
        'grid min-h-full min-w-0 flex-1 gap-4',
        rowTemplate(hasHeader, hasFooter),
        hasSidebar ? columnTemplates[sidebarSide] : columnTemplates.none,
        container && containerVariants({ padded: false, size: container }),
        className,
      )}
      data-slot="page-frame"
    >
      {hasHeader ? (
        <header
          className={cn(
            'row-start-1 min-w-0',
            headerSpan === 'content' ? contentColumn : 'col-span-full',
          )}
          data-slot="page-frame-header"
        >
          {header}
        </header>
      ) : null}
      <div
        className={cn(
          'flex min-h-0 min-w-0 flex-col',
          contentRow,
          contentColumn,
        )}
        data-slot="page-frame-content"
      >
        <ScrollArea
          className={scrollAreaClassName}
          contentProps={{ className: 'px-2' }}
        >
          {children}
        </ScrollArea>
      </div>
      {hasSidebar ? (
        <div
          className={cn(
            'flex min-h-0 w-96 flex-col',
            sidebarRows,
            sidebarColumn,
          )}
          data-slot="page-frame-sidebar"
        >
          <ScrollArea
            className={scrollAreaClassName}
            contentProps={{ className: 'px-2' }}
          >
            {sidebar}
          </ScrollArea>
        </div>
      ) : null}
      {hasFooter ? (
        <footer
          className="col-span-full row-start-[-2] min-w-0"
          data-slot="page-frame-footer"
        >
          {footer}
        </footer>
      ) : null}
    </div>
  )
}
