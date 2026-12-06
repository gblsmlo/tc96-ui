import { cn } from '@tc96/utils'
import type { ReactElement } from 'react'
import type { ActivityGroupProps } from '../../core'
import { ActivityDayLabelContext } from '../../store/activity-title'

/** One day of the feed: a muted 12px label and an `ol` named by it for the `ActivityItem`s. Without `label` it is just the list, and the `ActivityTime`s inside it show the day of an entry from another day. */
export function ActivityGroup({
  children,
  className,
  label,
  ...props
}: Readonly<ActivityGroupProps>): ReactElement {
  return (
    <div
      className={cn('flex flex-col', className)}
      data-slot="activity-group"
      {...props}
    >
      {label ? (
        <p
          className="mb-3 font-medium text-muted-foreground text-xs"
          data-slot="activity-group-label"
        >
          {label}
        </p>
      ) : null}
      <ActivityDayLabelContext.Provider value={Boolean(label)}>
        <ol aria-label={label} data-slot="activity-group-list">
          {children}
        </ol>
      </ActivityDayLabelContext.Provider>
    </div>
  )
}
