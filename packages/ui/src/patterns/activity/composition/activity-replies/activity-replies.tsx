import { cn } from '@tc96/utils'
import type { ReactElement } from 'react'
import type { ActivityRepliesProps } from '../../core'

/** The thread under a comment, inside its row: an `ol` of `ActivityItem`s for the replies. Each reply keeps the row grid, so its avatar and rail line up under the comment body. */
export function ActivityReplies({
  className,
  ...props
}: Readonly<ActivityRepliesProps>): ReactElement {
  return (
    <ol
      className={cn('mt-3', className)}
      data-slot="activity-replies"
      {...props}
    />
  )
}
