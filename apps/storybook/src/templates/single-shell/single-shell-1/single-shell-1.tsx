import { PageFrame } from '@tc96/patterns/page/composition/page-frame/page-frame'
import { cn } from '@tc96/utils'
import type { ReactElement, ReactNode } from 'react'

export interface SingleShell1Props {
  /** Body of the record, such as its description and subtasks; each child is stacked `gap-4` apart, at most `max-w-2xl` wide. */
  children: ReactNode
  /** Extra classes merged into the root container. */
  className?: string
  /** Content at the end of the page, across every column; rendered only when passed. */
  footer?: ReactNode
  /** Title and record properties of the record, above the body. */
  header: ReactNode
  /**
   * The columns the header spans. `content` keeps it above the body only, so the sidebar starts at the top; `full` crosses the sidebar. Defaults to `content`.
   */
  headerSpan?: 'full' | 'content'
  /** Record groups beside the body, in a column of 24rem, stacked `gap-4` apart; rendered only when passed. */
  sidebar?: ReactNode
  /** The side the sidebar sits on. Defaults to `right`. */
  sidebarSide?: 'left' | 'right'
}

/** Page of one record inside an app shell: the header with the title and record properties, the body below it and the record groups in a sidebar. A centered container takes 80% of the shell content area, between 72rem and 90rem, so the side space grows with the screen and with a collapsed shell sidebar; the body stays at most `max-w-2xl` wide so its lines stay readable; 72rem is the 42rem body plus the 24rem sidebar, the gap and the padding. Composes `PageFrame`; the page scrolls in the app shell, which runs with `padded={false}` and its default scroll area, so the body never scrolls on its own. */
export function SingleShell1({
  children,
  className,
  footer,
  header,
  headerSpan = 'content',
  sidebar,
  sidebarSide,
}: Readonly<SingleShell1Props>): ReactElement {
  return (
    <div
      className={cn(
        'mx-auto flex min-h-0 w-full max-w-[clamp(72rem,80%,90rem)] flex-1 flex-col px-4 py-4 md:px-6 lg:px-10',
        className,
      )}
      data-slot="single-shell"
    >
      <PageFrame
        footer={footer}
        header={<div className="flex flex-col gap-4">{header}</div>}
        headerSpan={headerSpan}
        sidebar={
          sidebar ? <div className="flex flex-col gap-4">{sidebar}</div> : null
        }
        sidebarSide={sidebarSide}
      >
        <div className="flex max-w-2xl flex-col gap-4">{children}</div>
      </PageFrame>
    </div>
  )
}
