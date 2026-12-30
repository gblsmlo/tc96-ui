import { cn } from '@tc96/utils'
import type { ReactElement, ReactNode } from 'react'
import { PageScrollArea } from '../../components/page-scroll-area'
import { PageFrame, type PageFrameProps } from '../page-frame/page-frame'

export interface SingleShellProps {
  /** Accessible name of the record, which tells one `article` from another. */
  'aria-label'?: string
  /** Body of the record; each child is stacked, in a column with a readable line length. */
  children: ReactNode
  /** Extra classes merged into the root container. */
  className?: string
  /** Content at the end of the page, across every column; rendered only when passed. */
  footer?: ReactNode
  /** Title and main properties of the record, above the body. */
  header: ReactNode
  /** The columns the header spans. `content` lets the sidebar start at the top; `full` crosses the sidebar. Defaults to `content`. */
  headerSpan?: 'full' | 'content'
  /** Record groups beside the body, stacked 8px apart; rendered only when passed. */
  sidebar?: ReactNode
  /** The side the sidebar sits on. Defaults to `right`. */
  sidebarSide?: 'left' | 'right'
  /**
   * Where the sidebar goes when the space for the page is narrower than 56rem, as on a phone or a tablet. `top` puts it between the header and the body, `bottom` between the body and the footer, and `hidden` removes it from view. Defaults to `bottom`.
   */
  sidebarWhenNarrow?: PageFrameProps['sidebarWhenNarrow']
}

/**
 * The page of one record: a header, the body and an optional sidebar, inside a centered container. It is an `article` that takes the height its parent leaves, so it needs no element around it.
 * The container takes 80% of its parent, between 73.5rem and 90rem, and the body stays at most `max-w-2xl` wide so its lines stay readable, at least 40px from the sidebar. Without a sidebar the header and the body are one centered column of that width.
 * Mount it in the app shell with `padded={false}`. With `scrollArea={false}` the body and the sidebar scroll and the header stays; with the default scroll area the whole page scrolls.
 */
export function SingleShell({
  'aria-label': ariaLabel,
  children,
  className,
  footer,
  header,
  headerSpan = 'content',
  sidebar,
  sidebarSide,
  sidebarWhenNarrow,
}: Readonly<SingleShellProps>): ReactElement {
  return (
    <article
      aria-label={ariaLabel}
      className={cn(
        'mx-auto flex min-h-0 w-full max-w-[clamp(73.5rem,80%,90rem)] flex-1 flex-col px-4 py-4 md:px-6 lg:px-10',
        className,
      )}
      data-slot="single-shell"
    >
      <PageFrame
        className={cn('gap-x-10', !sidebar && 'mx-auto w-full max-w-2xl')}
        footer={footer}
        header={<div className="flex flex-col gap-4">{header}</div>}
        headerSpan={headerSpan}
        sidebar={
          sidebar ? <div className="flex flex-col gap-2">{sidebar}</div> : null
        }
        sidebarSide={sidebarSide}
        sidebarWhenNarrow={sidebarWhenNarrow}
      >
        <PageScrollArea>
          <div className="flex max-w-2xl flex-col gap-4">{children}</div>
        </PageScrollArea>
      </PageFrame>
    </article>
  )
}
