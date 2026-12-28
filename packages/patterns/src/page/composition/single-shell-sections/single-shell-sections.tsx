import type { ReactElement, ReactNode } from 'react'

export interface SingleShellSectionsProps {
  /** The groups, in order, such as what waits for the user and the activity. */
  children: ReactNode
}

/** The groups that close the body of a `SingleShell`, one under the other, 32px under the content of the record. */
export function SingleShellSections({
  children,
}: Readonly<SingleShellSectionsProps>): ReactElement {
  return (
    <div className="flex flex-col gap-4 pt-4" data-slot="single-shell-sections">
      {children}
    </div>
  )
}
