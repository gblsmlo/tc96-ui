import {
  type ContainerProps,
  containerVariants,
} from '@tc96/primitives/container'
import { cn } from '@tc96/utils'
import type { ReactElement, ReactNode } from 'react'
import { PageScrollArea } from '../../components/page-scroll-area'

export interface PageFrameProps {
  /** The page content, in the region that takes the remaining space. The region does not scroll: the content takes its height and scrolls inside itself, as `Collection` does in its body. */
  children?: ReactNode
  /** Classes merged on the element that lays out the regions. */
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
  /**
   * Where the panel goes when the space for the frame is narrower than 56rem, as on a phone or a tablet. `top` puts it between the header and the content, `bottom` between the content and the footer, and `hidden` removes it from view. Defaults to `bottom`.
   */
  sidebarWhenNarrow?: 'top' | 'bottom' | 'hidden'
}

const rowTemplates = {
  both: '@4xl/page-frame:grid-rows-[auto_minmax(0,1fr)_auto]',
  footer: '@4xl/page-frame:grid-rows-[minmax(0,1fr)_auto]',
  header: '@4xl/page-frame:grid-rows-[auto_minmax(0,1fr)]',
  none: '@4xl/page-frame:grid-rows-[minmax(0,1fr)]',
} as const

const columnTemplates = {
  left: '@4xl/page-frame:grid-cols-[auto_minmax(0,1fr)]',
  none: '@4xl/page-frame:grid-cols-[minmax(0,1fr)]',
  right: '@4xl/page-frame:grid-cols-[minmax(0,1fr)_auto]',
} as const

function rowTemplate(hasHeader: boolean, hasFooter: boolean): string {
  if (hasHeader && hasFooter) return rowTemplates.both
  if (hasHeader) return rowTemplates.header
  if (hasFooter) return rowTemplates.footer
  return rowTemplates.none
}

/**
 * The main region of a page inside an app shell: optional header and footer around the content, and an optional panel beside the content.
 * When the space for the frame is narrower than 56rem the panel leaves the side: `sidebarWhenNarrow` puts it above or below the content, or hides it. In a parent with a fixed height the panel then takes at most 40% of the frame and scrolls inside itself.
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
  sidebarWhenNarrow = 'bottom',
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
  const sidebarOnTop = hasSidebar && sidebarWhenNarrow === 'top'

  return (
    <div className="@container/page-frame flex min-h-full min-w-0 flex-1 flex-col">
      <div
        className={cn(
          'flex min-h-0 min-w-0 flex-1 flex-col gap-4 @4xl/page-frame:grid',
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
            'flex min-h-0 min-w-0 flex-1 flex-col',
            contentRow,
            contentColumn,
            sidebarOnTop && 'order-1',
          )}
          data-slot="page-frame-content"
        >
          {children}
        </div>
        {hasSidebar ? (
          <div
            className={cn(
              'max-h-2/5 min-h-0 flex-col @4xl/page-frame:flex @4xl/page-frame:max-h-none @4xl/page-frame:w-96',
              sidebarWhenNarrow === 'hidden' ? 'hidden' : 'flex',
              sidebarRows,
              sidebarColumn,
            )}
            data-slot="page-frame-sidebar"
          >
            <PageScrollArea>{sidebar}</PageScrollArea>
          </div>
        ) : null}
        {hasFooter ? (
          <footer
            className={cn(
              'col-span-full row-start-[-2] min-w-0',
              sidebarOnTop && 'order-2',
            )}
            data-slot="page-frame-footer"
          >
            {footer}
          </footer>
        ) : null}
      </div>
    </div>
  )
}
