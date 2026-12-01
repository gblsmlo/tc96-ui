import { CardPanel } from '@tc96/ui/card'
import type { ComponentProps, ReactElement, ReactNode } from 'react'
import { useId } from 'react'
import type { WidgetExpandProps } from '../shared/expandable-list'
import { WidgetHeader } from '../shared/widget-header'
import { WidgetShell } from '../shared/widget-shell'
import { type Activity, ActivityTimeline } from './activity-timeline'

/** Props of `ActivityFeedWidget`. */
export interface ActivityFeedWidgetProps
  extends Omit<ComponentProps<'div'>, 'children' | 'title'> {
  /** Control shown at the end of the header, such as a link or a menu. */
  action?: ReactNode
  /** Activities in display order, newest first. */
  activities: readonly Activity[]
  /** Collapse settings of the list. */
  expand?: WidgetExpandProps
  /** Text shown when there are no activities. Defaults to `Sem atividades`. */
  emptyLabel?: ReactNode
  /**
   * Accessible name of the list. Defaults to the title when it is a string,
   * else `Atividades`.
   */
  listLabel?: string
  /** Card heading; also names the card region. */
  title: ReactNode
}

/** Card with a timeline of recent activities. */
export function ActivityFeedWidget({
  action,
  activities,
  className,
  expand,
  emptyLabel,
  listLabel,
  title,
  ...props
}: Readonly<ActivityFeedWidgetProps>): ReactElement {
  const titleId = useId()

  return (
    <WidgetShell
      aria-labelledby={titleId}
      className={className}
      data-widget="activity-feed"
      {...props}
    >
      <WidgetHeader action={action} title={title} titleId={titleId} />
      <CardPanel className="grid gap-5 px-5 pb-5">
        <ActivityTimeline
          activities={activities}
          aria-label={
            listLabel ?? (typeof title === 'string' ? title : 'Atividades')
          }
          {...(emptyLabel === undefined ? {} : { emptyLabel })}
          {...(expand ? { expand } : {})}
        />
      </CardPanel>
    </WidgetShell>
  )
}
