import { Badge } from '@tc96/primitives/badge'
import { formatAmount } from '@tc96/core/helpers/format'
import { cn } from '@tc96/utils'
import type { ReactElement } from 'react'
import { AvatarStack } from '@tc96/patterns/widgets/shared/avatar-stack'
import { ExpandableList } from '@tc96/patterns/widgets/shared/expandable-list'
import type { WidgetTone } from '@tc96/patterns'
import { WidgetFrame } from '@tc96/patterns/widgets/shared/widget-frame'
import { CrmWidget3Skeleton } from './crm-widget-3-skeleton'
import { defaultCrmWidget3Labels } from './labels'
import type { CrmWidget3Props, DealListItemProps, DealListProps } from './types'

const stageVariants: Record<
  WidgetTone,
  'error' | 'info' | 'success' | 'warning'
> = {
  destructive: 'error',
  info: 'info',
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

/** Row with the name, stage, company, value and owner of one deal. */
export function DealListItem({
  className,
  meta,
  company,
  format,
  icon,
  name,
  owner,
  ownerLabel = 'Owner',
  stage,
  value,
  ...props
}: Readonly<DealListItemProps>): ReactElement {
  return (
    <li
      className={cn(
        'flex min-w-0 items-center gap-3 py-3 first:pt-0 last:pb-0',
        className,
      )}
      data-slot="deal-list-item"
      {...props}
    >
      {icon}
      <div className="flex min-w-0 flex-1 flex-wrap items-center gap-x-3 gap-y-1">
        <div className="grid min-w-40 flex-1 gap-1">
          <div className="flex min-w-0 items-center gap-2">
            <span className="truncate font-medium text-sm">{name}</span>
            {stage ? (
              <Badge
                data-slot="deal-stage"
                data-tone={stage.tone ?? 'info'}
                variant={stageVariants[stage.tone ?? 'info']}
              >
                {stage.label}
              </Badge>
            ) : null}
          </div>
          {company || meta ? (
            <span className="flex min-w-0 items-center gap-1.5 text-muted-foreground text-xs">
              {company ? <span className="truncate">{company}</span> : null}
              {company && meta ? <span aria-hidden="true">·</span> : null}
              {meta ? <span className="shrink-0 truncate">{meta}</span> : null}
            </span>
          ) : null}
        </div>
        <span className="shrink-0 font-semibold text-sm tabular-nums">
          {formatAmount(value, format)}
        </span>
      </div>
      {owner ? (
        <AvatarStack
          aria-label={ownerLabel}
          className="shrink-0"
          people={[owner]}
          size="sm"
        />
      ) : null}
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
  format,
  labels: labelsProp,
  onRetry,
  pending,
  title,
  ...props
}: Readonly<CrmWidget3Props>): ReactElement {
  const labels = { ...defaultCrmWidget3Labels, ...labelsProp }

  return (
    <WidgetFrame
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
              labels.list ?? (typeof title === 'string' ? title : 'Deals')
            }
          >
            {shown.map(({ id, ...deal }) => (
              <DealListItem
                key={id}
                {...deal}
                {...(format ? { format } : {})}
                {...(labels.owner ? { ownerLabel: labels.owner } : {})}
              />
            ))}
          </DealList>
        )}
      </ExpandableList>
    </WidgetFrame>
  )
}
