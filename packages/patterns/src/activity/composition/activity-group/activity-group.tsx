import { CaretDownIcon } from '@phosphor-icons/react'
import {
  Collapsible,
  CollapsiblePanel,
  CollapsibleTrigger,
} from '@tc96/primitives/collapsible'
import { cn } from '@tc96/utils'
import type { ReactElement, ReactNode } from 'react'
import type { ActivityGroupProps } from '../../core'
import { ActivityDayLabelContext } from '../../store/activity-title'

const labelClassName = 'font-medium text-muted-foreground text-xs'

function GroupList({
  children,
  label,
}: Readonly<{ children: ReactNode; label?: string }>): ReactElement {
  return (
    <ActivityDayLabelContext.Provider value={Boolean(label)}>
      <ol aria-label={label} data-slot="activity-group-list">
        {children}
      </ol>
    </ActivityDayLabelContext.Provider>
  )
}

/** One day of the feed: a muted 12px label and an `ol` named by it for the `ActivityItem`s. Without `label` it is just the list, and the `ActivityTime`s inside it show the day of an entry from another day. With `collapsible` the label is the button that shows and hides the day. */
export function ActivityGroup({
  children,
  className,
  collapsible = false,
  defaultOpen = true,
  label,
  ...props
}: Readonly<ActivityGroupProps>): ReactElement {
  if (collapsible && label) {
    return (
      <Collapsible
        className={cn('flex flex-col', className)}
        data-slot="activity-group"
        defaultOpen={defaultOpen}
        render={<div {...props} />}
      >
        <CollapsibleTrigger
          className={cn(
            'group/trigger mb-3 inline-flex items-center gap-1 self-start rounded-sm outline-none focus-visible:ring-2 focus-visible:ring-ring',
            labelClassName,
          )}
          data-slot="activity-group-label"
        >
          <CaretDownIcon
            aria-hidden="true"
            className="size-3 shrink-0 -rotate-90 transition-transform group-data-panel-open/trigger:rotate-0"
          />
          {label}
        </CollapsibleTrigger>
        <CollapsiblePanel>
          <GroupList label={label}>{children}</GroupList>
        </CollapsiblePanel>
      </Collapsible>
    )
  }

  return (
    <div
      className={cn('flex flex-col', className)}
      data-slot="activity-group"
      {...props}
    >
      {label ? (
        <p
          className={cn('mb-3', labelClassName)}
          data-slot="activity-group-label"
        >
          {label}
        </p>
      ) : null}
      <GroupList label={label}>{children}</GroupList>
    </div>
  )
}
