import { useLocaleFormat } from '@tc96/primitives/lib/locale'
import { StatusBadge } from '@tc96/patterns/status-badge/components/status-badge'
import { formatAmount } from '@tc96/core/helpers/format'
import { cn } from '@tc96/utils'
import type { ReactElement } from 'react'
import { ExpandableList } from '../../shared/expandable-list'
import type { WidgetTone } from '@tc96/patterns'
import type { StatusType } from '@tc96/patterns/status-badge/core'
import { Widget } from '@tc96/patterns/widgets/shared/widget'
import { CrmWidget3Skeleton } from './crm-widget-3-skeleton'
import { defaultCrmWidget3Labels } from './labels'
import type { CrmWidget3Props, DealListItemProps, DealListProps } from './types'

const stageStatus: Record<WidgetTone, StatusType> = {
  destructive: 'error',
  info: 'run',
  success: 'success',
  warning: 'warning',
}

/** Divided list that holds `DealListItem` rows. */
export function DealList({
  className,
  ...props
}: Readonly<DealListProps>): ReactElement {
  return (
    <ul
      className={cn('divide-y divide-border/40', className)}
      data-slot="deal-list"
      {...props}
    />
  )
}

/** Row with the name and company of one deal, and its value and stage on the right. */
export function DealListItem({
  className,
  meta,
  company,
  format: formatProp,
  name,
  stage,
  value,
  ...props
}: Readonly<DealListItemProps>): ReactElement {
  const format = useLocaleFormat(formatProp)
  return (
    <li
      className={cn(
        'flex min-w-0 items-center gap-3 py-3 first:pt-0 last:pb-0',
        className,
      )}
      data-slot="deal-list-item"
      {...props}
    >
      <div className="grid min-w-0 flex-1 gap-1">
        <span className="truncate font-medium text-sm">{name}</span>
        {company || meta ? (
          <span className="flex min-w-0 items-center gap-1.5 text-muted-foreground text-xs">
            {company ? <span className="truncate">{company}</span> : null}
            {company && meta ? <span aria-hidden="true">·</span> : null}
            {meta ? <span className="shrink-0 truncate">{meta}</span> : null}
          </span>
        ) : null}
      </div>
      <div className="grid shrink-0 justify-items-end gap-1">
        <span className="font-medium text-xs tabular-nums">
          {formatAmount(value, format)}
        </span>
        {stage ? (
          <StatusBadge
            data-slot="deal-stage"
            data-tone={stage.tone ?? 'info'}
            status={stageStatus[stage.tone ?? 'info']}
          >
            {stage.label}
          </StatusBadge>
        ) : null}
      </div>
    </li>
  )
}

/** Card with a list of sales deals. */
export function CrmWidget3({
  action,
  className,
  deals,
  error,
  expand,
  format: formatProp,
  labels: labelsProp,
  onRetry,
  pending,
  title,
  ...props
}: Readonly<CrmWidget3Props>): ReactElement {
  const format = useLocaleFormat(formatProp)
  const labels = { ...defaultCrmWidget3Labels, ...labelsProp }

  return (
    <Widget
      action={action}
      empty={deals.length ? undefined : labels.empty}
      error={error}
      labels={labels}
      onRetry={onRetry}
      pending={pending}
      skeleton={<CrmWidget3Skeleton />}
      title={title}
      className={className}
      data-widget="deals"
      {...props}
    >
      <ExpandableList items={deals} {...expand}>
        {(shown) => (
          <DealList
            aria-label={
              labelsProp?.list ??
              (typeof title === 'string' ? title : labels.list)
            }
          >
            {shown.map(({ id, ...deal }) => (
              <DealListItem key={id} {...deal} format={format} />
            ))}
          </DealList>
        )}
      </ExpandableList>
    </Widget>
  )
}
