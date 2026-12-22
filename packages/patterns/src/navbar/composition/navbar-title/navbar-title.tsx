import type { ReactElement, ReactNode } from 'react'

export interface NavbarTitleProps {
  /** The title of the page. */
  children?: ReactNode
  /** A line under the title, such as when the page was saved. */
  description?: ReactNode
}

/** The title of the page as its `h1`, with an optional line under it. */
export function NavbarTitle({
  children,
  description,
}: Readonly<NavbarTitleProps>): ReactElement {
  return (
    <div className="flex min-w-0 flex-col">
      <h1 className="truncate font-medium text-sm">{children}</h1>
      {description ? (
        <p className="truncate text-muted-foreground text-xs">{description}</p>
      ) : null}
    </div>
  )
}
