import { Badge } from '@tc96/primitives/badge'
import { CardPanel } from '@tc96/primitives/card'
import {
  type AmountFormatOptions,
  formatAmount,
} from '@tc96/core/helpers/format'
import { cn } from '@tc96/utils'
import type { ComponentProps, ReactElement, ReactNode } from 'react'
import { useId } from 'react'
import { AvatarStack, type AvatarStackPerson } from '../shared/avatar-stack'
import {
  ExpandableList,
  type WidgetExpandProps,
} from '../shared/expandable-list'
import { WidgetHeader } from '../shared/widget-header'
import { WidgetShell } from '../shared/widget-shell'
import type { WidgetTone } from '../types'

/** Stage badge of a deal. */
export interface DealStage {
  /** Badge text. */
  label: ReactNode
  /** Badge color. Defaults to `info`. */
  tone?: WidgetTone
}

/** A sales deal listed in `DealsWidget`. */
export interface Deal {
  /** Expected close date or similar note, already formatted. */
  closeLabel?: ReactNode
  /** Company the deal is with. */
  company?: ReactNode
  /** Leading icon or logo. */
  icon?: ReactNode
  /** Stable key of the deal. */
  id: string
  /** Deal name. */
  name: ReactNode
  /** Person in charge of the deal. */
  owner?: AvatarStackPerson
  /** Current stage, shown as a badge. */
  stage?: DealStage
  /** Deal amount. */
  value: number
}

const stageVariants: Record<
  WidgetTone,
  'error' | 'info' | 'success' | 'warning'
> = {
  destructive: 'error',
  info: 'info',
  success: 'success',
  warning: 'warning',
}

/** Props of `DealList`. */
export interface DealListProps extends ComponentProps<'ul'> {}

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

/** Props of `DealListItem`. */
export interface DealListItemProps extends Omit<
  ComponentProps<'li'>,
  'children' | 'title'
> {
  /** Expected close date or similar note, already formatted. */
  closeLabel?: ReactNode
  /** Company the deal is with. */
  company?: ReactNode
  /** Intl formatting options for the value. */
  format?: AmountFormatOptions
  /** Leading icon or logo. */
  icon?: ReactNode
  /** Deal name. */
  name: ReactNode
  /** Person in charge of the deal. */
  owner?: AvatarStackPerson
  /** Accessible name of the owner avatar. Defaults to `Responsável`. */
  ownerLabel?: string
  /** Current stage, shown as a badge. */
  stage?: DealStage
  /** Deal amount. */
  value: number
}

/** Row with the name, stage, company, value and owner of one deal. */
export function DealListItem({
  className,
  closeLabel,
  company,
  format,
  icon,
  name,
  owner,
  ownerLabel = 'Responsável',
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
      <div className="grid min-w-0 flex-1 gap-1">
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
        {company || closeLabel ? (
          <span className="flex min-w-0 items-center gap-1.5 text-muted-foreground text-xs">
            {company ? <span className="truncate">{company}</span> : null}
            {company && closeLabel ? <span aria-hidden="true">·</span> : null}
            {closeLabel ? (
              <span className="shrink-0 truncate">{closeLabel}</span>
            ) : null}
          </span>
        ) : null}
      </div>
      <div className="flex shrink-0 items-center gap-3">
        <span className="font-semibold text-sm tabular-nums">
          {formatAmount(value, format)}
        </span>
        {owner ? (
          <AvatarStack aria-label={ownerLabel} people={[owner]} size="sm" />
        ) : null}
      </div>
    </li>
  )
}

/** Props of `DealsWidget`. */
export interface DealsWidgetProps extends Omit<
  ComponentProps<'div'>,
  'children' | 'title'
> {
  /** Control shown at the end of the header, such as a link or a menu. */
  action?: ReactNode
  /** Deals in display order. */
  deals: readonly Deal[]
  /** Text shown when there are no deals. Defaults to `Sem negócios`. */
  emptyLabel?: ReactNode
  /** Collapse settings of the list. */
  expand?: WidgetExpandProps
  /** Intl formatting options for the deal values. */
  format?: AmountFormatOptions
  /**
   * Accessible name of the list. Defaults to the title when it is a string,
   * else `Negócios`.
   */
  listLabel?: string
  /** Accessible name of each owner avatar. */
  ownerLabel?: string
  /** Card heading; also names the card region. */
  title: ReactNode
}

/** Card with a list of sales deals. */
export function DealsWidget({
  action,
  className,
  deals,
  emptyLabel = 'Sem negócios',
  expand,
  format,
  listLabel,
  ownerLabel,
  title,
  ...props
}: Readonly<DealsWidgetProps>): ReactElement {
  const titleId = useId()

  return (
    <WidgetShell
      density="medium"
      aria-labelledby={titleId}
      className={className}
      data-widget="deals"
      {...props}
    >
      <WidgetHeader action={action} title={title} titleId={titleId} />
      <CardPanel className="grid gap-5">
        {deals.length ? (
          <ExpandableList items={deals} {...expand}>
            {(shown) => (
              <DealList
                aria-label={
                  listLabel ?? (typeof title === 'string' ? title : 'Negócios')
                }
              >
                {shown.map(({ id, ...deal }) => (
                  <DealListItem
                    key={id}
                    {...deal}
                    {...(format ? { format } : {})}
                    {...(ownerLabel ? { ownerLabel } : {})}
                  />
                ))}
              </DealList>
            )}
          </ExpandableList>
        ) : (
          <p className="text-muted-foreground text-sm" data-slot="deals-empty">
            {emptyLabel}
          </p>
        )}
      </CardPanel>
    </WidgetShell>
  )
}
