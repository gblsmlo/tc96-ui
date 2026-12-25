import type { ReactElement } from 'react'
import { WidgetActivityEntries } from '@tc96/patterns/widgets/shared/widget-activity-entries'
import { WidgetFrame } from '@tc96/patterns/widgets/shared/widget-frame'
import { CrmWidget1Skeleton } from './crm-widget-1-skeleton'
import { defaultCrmWidget1Labels } from './labels'
import type { CrmWidget1Props } from './types'

/** Card with a feed of recent activity entries. */
export function CrmWidget1({
  action,
  className,
  entries,
  error,
  expand,
  labels: labelsProp,
  locale,
  now,
  onRetry,
  pending,
  schema,
  timeZone,
  title,
  ...props
}: Readonly<CrmWidget1Props>): ReactElement {
  const labels = { ...defaultCrmWidget1Labels, ...labelsProp }

  return (
    <WidgetFrame
      action={action}
      error={error}
      labels={labels}
      onRetry={onRetry}
      pending={pending}
      skeleton={<CrmWidget1Skeleton />}
      title={title}
      className={className}
      data-widget="activity-feed"
      {...props}
    >
      <WidgetActivityEntries
        aria-label={
          labels.list ?? (typeof title === 'string' ? title : 'Activities')
        }
        emptyLabel={labels.empty}
        entries={entries}
        expand={expand}
        locale={locale}
        now={now}
        schema={schema}
        timeZone={timeZone}
      />
    </WidgetFrame>
  )
}
