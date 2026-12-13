'use client'

import { Avatar, AvatarFallback, AvatarImage } from '@tc96/primitives/avatar'
import { getInitials } from '@tc96/core/helpers/initials'
import { IconFrame } from '@tc96/primitives/icon-frame'
import {
  definePriorityAppearance,
  defineStatusAppearance,
} from '@tc96/primitives/lib/vocabulary'
import type {
  CollectionCellProps,
  CollectionSlotProps,
} from '@tc96/patterns/collection/parts'
import {
  type DataGridConditionFilterField,
  DataGridConditionFilters,
} from '@tc96/patterns/data-grid/components/data-grid-condition-filters'
import type { DataGridConditionField } from '@tc96/patterns/data-grid/lib/data-grid-conditions'
import { cn } from '@tc96/utils'
import {
  DataSelect,
  dataSelectOptions,
} from '../shared/properties/data-properties'
import { fillRevenueText } from './revenue-format'
import type { revenueRenewalsDefinition } from './revenue-renewals-definition'
import {
  revenueRenewalsRisks,
  revenueRenewalsSegments,
  revenueRenewalsStages,
} from './revenue-renewals-options'
import type {
  RevenueRenewalsHealth,
  RevenueRenewalsPartsOptions,
  RevenueRenewalsRisk,
  RevenueRenewalsStage,
  RevenueRenewalsUrgency,
} from './types'

type RenewalsView = typeof revenueRenewalsDefinition

export type RevenueRenewalsCellProps = CollectionCellProps<
  RenewalsView,
  RevenueRenewalsPartsOptions
>

type RenewalsSlotProps = CollectionSlotProps<
  RenewalsView,
  RevenueRenewalsPartsOptions
>

export const revenueRenewalsStageAppearance =
  defineStatusAppearance<RevenueRenewalsStage>({
    'commercial-review': 'in-review',
    'legal-review': 'in-review',
    preparing: 'todo',
    signed: 'done',
  })

export const revenueRenewalsRiskAppearance =
  definePriorityAppearance<RevenueRenewalsRisk>({
    critical: 'urgent',
    high: 'high',
    low: 'low',
    medium: 'medium',
  })

const selectedText = 'in-data-[state=selected]:text-foreground'

const healthBars = {
  'at-risk': 'bg-destructive',
  healthy: 'bg-success',
  watchlist: 'bg-warning',
} as const satisfies Record<RevenueRenewalsHealth, string>

const revenueRenewalsHealthLevel = (health: number): RevenueRenewalsHealth =>
  health < 0.55 ? 'at-risk' : health < 0.75 ? 'watchlist' : 'healthy'

const revenueRenewalsUrgencyOf = (days: number): RevenueRenewalsUrgency =>
  days < 0 ? 'overdue' : days <= 30 ? 'soon' : 'later'

const dueTone = (days: number) =>
  days <= 14
    ? 'text-destructive-foreground'
    : days <= 30
      ? 'text-warning-foreground'
      : 'text-foreground'

/** The logo or initial, the name, the owner and the segment of the account. */
export function RevenueRenewalsAccountCell({
  record,
  texts,
}: RevenueRenewalsCellProps) {
  const { account, owner } = record

  return (
    <div className="flex min-w-0 items-center gap-3">
      <IconFrame shape="rounded" size="sm">
        {account.logoUrl ? (
          <img alt="" className="size-5 object-contain" src={account.logoUrl} />
        ) : (
          <span aria-hidden="true" className="font-semibold text-sm">
            {getInitials(account.name).slice(0, 1)}
          </span>
        )}
      </IconFrame>
      <span className="grid min-w-0 gap-0.5">
        <span className="truncate font-medium">{account.name}</span>
        <span className="flex min-w-0 items-center gap-1.5 text-muted-foreground">
          <span aria-hidden="true" className="text-foreground">
            <Avatar className="size-4">
              {owner.imageUrl ? (
                <AvatarImage alt="" src={owner.imageUrl} />
              ) : null}
              <AvatarFallback className="text-[0.5rem]">
                {getInitials(owner.label)}
              </AvatarFallback>
            </Avatar>
          </span>
          <span className="truncate">{owner.label}</span>
          <span aria-hidden="true">·</span>
          <span className="truncate">{texts.segments[account.segment]}</span>
        </span>
      </span>
    </div>
  )
}

/** How long is left to the renewal, tinted by urgency, over the renewal date. */
export function RevenueRenewalsRenewalCell({
  options,
  record,
  texts,
}: RevenueRenewalsCellProps) {
  const urgency = revenueRenewalsUrgencyOf(record.dueInDays)

  return (
    <span className="grid min-w-0 gap-0.5">
      <span
        className={cn(
          'truncate font-medium',
          dueTone(record.dueInDays),
          selectedText,
        )}
        data-urgency={urgency}
      >
        {fillRevenueText(texts.due[urgency], {
          days: Math.abs(record.dueInDays),
        })}
      </span>
      <span className="truncate text-muted-foreground tabular-nums">
        {options.format.date(record.renewalDate)}
      </span>
    </span>
  )
}

/** The annual recurring revenue of the renewal over its upside. */
export function RevenueRenewalsArrCell({
  options,
  record,
  texts,
}: RevenueRenewalsCellProps) {
  const hasUpside = record.upside > 0

  return (
    <span className="grid min-w-0 gap-0.5">
      <span className="font-medium tabular-nums">
        {options.format.money(record.arr)}
      </span>
      <span
        className={cn(
          'truncate tabular-nums',
          hasUpside
            ? cn('text-success-foreground', selectedText)
            : 'text-muted-foreground',
        )}
        data-upside={hasUpside ? 'positive' : 'none'}
      >
        {fillRevenueText(texts.upside, {
          amount: options.format.money(record.upside),
        })}
      </span>
    </span>
  )
}

/** The account health as a percentage and a bar. */
export function RevenueRenewalsHealthCell({
  options,
  record,
  texts,
}: RevenueRenewalsCellProps) {
  const level = revenueRenewalsHealthLevel(record.health)
  const percent = options.format.percent(record.health)

  return (
    <div className="grid min-w-0 gap-1" data-health={level}>
      <div aria-hidden="true" className="flex items-center gap-2">
        <span className="block h-1.5 w-20 shrink-0 overflow-hidden rounded-full bg-muted">
          <span
            className={cn('block h-full rounded-full', healthBars[level])}
            style={{
              width: `${Math.min(Math.max(record.health, 0), 1) * 100}%`,
            }}
          />
        </span>
        <span className="text-muted-foreground tabular-nums">{percent}</span>
      </div>
      <span aria-hidden="true" className="text-muted-foreground">
        {texts.health[level]}
      </span>
      <span className="sr-only">
        {fillRevenueText(texts.healthScore, {
          level: texts.health[level],
          percent,
        })}
      </span>
    </div>
  )
}

/** The pipeline stage of the renewal as a read-only status. */
export function RevenueRenewalsStageCell({
  labels,
  record,
  texts,
}: RevenueRenewalsCellProps) {
  return (
    <DataSelect
      ariaLabel={labels.columns.stage}
      options={dataSelectOptions(
        revenueRenewalsStages,
        texts.stages,
        revenueRenewalsStageAppearance,
      )}
      value={record.stage}
    />
  )
}

/** The risk level of the renewal as a read-only priority. */
export function RevenueRenewalsRiskCell({
  labels,
  record,
  texts,
}: RevenueRenewalsCellProps) {
  return (
    <DataSelect
      ariaLabel={labels.columns.risk}
      options={dataSelectOptions(
        revenueRenewalsRisks,
        texts.risks,
        revenueRenewalsRiskAppearance,
      )}
      value={record.risk}
    />
  )
}

/** The condition chips above the table, drawn only when `options.conditions` is set: Filtros, one chip per condition and Limpar filtros, each change reporting the `conditions` event with the whole next list. */
export function RevenueRenewalsConditions({
  options,
  report,
  texts,
}: RenewalsSlotProps) {
  const { conditions, format, owners } = options
  if (conditions === undefined) return null
  const { fields: names } = texts
  const optionsOf = (
    ids: readonly string[],
    labelOf: Readonly<Record<string, string>>,
  ) => ids.map((id) => ({ label: labelOf[id] ?? id, value: id }))
  const fields: DataGridConditionFilterField[] = [
    { columnId: 'account', kind: 'text', label: names.account },
    {
      columnId: 'owner',
      kind: 'option',
      label: names.owner,
      options: owners.map((owner) => ({ label: owner.label, value: owner.id })),
    },
    {
      columnId: 'segment',
      kind: 'option',
      label: names.segment,
      options: optionsOf(revenueRenewalsSegments, texts.segments),
    },
    {
      columnId: 'stage',
      kind: 'option',
      label: names.stage,
      options: optionsOf(revenueRenewalsStages, texts.stages),
    },
    {
      columnId: 'risk',
      kind: 'option',
      label: names.risk,
      options: optionsOf(revenueRenewalsRisks, texts.risks),
    },
    { columnId: 'arr', kind: 'number', label: names.arr },
    { columnId: 'health', kind: 'number', label: names.health },
    { columnId: 'renewal', kind: 'date', label: names.renewal },
  ]
  const formatValue = (field: DataGridConditionField, value: string) => {
    if (field.columnId === 'arr') return format.money(Number(value))
    if (field.columnId === 'renewal') return format.date(value)
    return (
      field.options?.find((option) => option.value === value)?.label ?? value
    )
  }
  const chips = texts.conditions
  const withField = (template: string) => (field: string) =>
    fillRevenueText(template, { field })

  return (
    <DataGridConditionFilters
      conditions={conditions}
      fields={fields}
      formatValue={formatValue}
      labels={{
        ...chips,
        condition: withField(chips.condition),
        conditionActions: withField(chips.conditionActions),
        editValue: withField(chips.editValue),
      }}
      onConditionsChange={(next) =>
        report({ event: 'conditions', payload: next, type: 'event' })
      }
      operatorLabels={texts.operators}
    />
  )
}
