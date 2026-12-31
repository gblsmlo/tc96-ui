import { useLocaleTag } from '@tc96/primitives/lib/locale'
import type { ReactElement } from 'react'
import { WidgetActivityEntries } from '@tc96/patterns/widgets/shared/widget-activity-entries'
import { ExpandableList } from '../../shared/expandable-list'
import { Widget } from '@tc96/patterns/widgets/shared/widget'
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
  locale: localeProp,
  now,
  onRetry,
  pending,
  schema,
  timeZone,
  title,
  ...props
}: Readonly<CrmWidget1Props>): ReactElement {
  const locale = useLocaleTag(localeProp)
  const labels = { ...defaultCrmWidget1Labels, ...labelsProp }

  return (
    <Widget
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
      <ExpandableList items={entries} {...expand}>
        {(shown) => (
          <WidgetActivityEntries
            aria-label={
              labelsProp?.list ??
              (typeof title === 'string' ? title : labels.list)
            }
            emptyLabel={labels.empty}
            entries={shown}
            locale={locale}
            now={now}
            schema={schema}
            timeZone={timeZone}
          />
        )}
      </ExpandableList>
    </Widget>
  )
}
