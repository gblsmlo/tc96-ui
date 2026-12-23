import type { ReactElement, ReactNode } from 'react'

export interface SingleShellProps {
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
  /** Record groups beside the body; rendered only when passed. */
  sidebar?: ReactNode
  /** The side the sidebar sits on. Defaults to `right`. */
  sidebarSide?: 'left' | 'right'
}

/** The page of one record: a header, the body and an optional sidebar, inside a centered container. */
export function SingleShell(_props: Readonly<SingleShellProps>): ReactElement {
  throw new Error('not implemented')
}
