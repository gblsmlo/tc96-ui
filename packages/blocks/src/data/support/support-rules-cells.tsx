import {
  ArrowCounterClockwiseIcon,
  ClockIcon,
  FunnelSimpleIcon,
  LightningIcon,
  PulseIcon,
  SlidersHorizontalIcon,
  TagIcon,
  UsersIcon,
  WarningIcon,
} from '@phosphor-icons/react'
import { Button } from '@tc96/primitives/button'
import { formatAmount } from '@tc96/core/helpers/format'
import { IconFrame } from '@tc96/primitives/icon-frame'
import type {
  CollectionCellProps,
  CollectionSlotProps,
} from '@tc96/patterns/collection/parts'
import { Switch } from '@tc96/primitives/switch'
import { ToolbarButton } from '@tc96/primitives/toolbar'
import { cn } from '@tc96/utils'
import type { ComponentType } from 'react'
import { DataSelect } from '../shared/properties/data-properties'
import type { supportRulesDefinition } from './support-rules-definition'
import type {
  SupportRuleIcon,
  SupportRuleRow,
  SupportRulesPartsOptions,
} from './types'

/** The props every cell of `supportRulesParts` receives. */
export type SupportRuleCellProps = CollectionCellProps<
  typeof supportRulesDefinition,
  SupportRulesPartsOptions
>

const ruleIcons = {
  alert: WarningIcon,
  clock: ClockIcon,
  people: UsersIcon,
  sliders: SlidersHorizontalIcon,
  tag: TagIcon,
} as const satisfies Record<
  SupportRuleIcon,
  ComponentType<{ 'aria-hidden'?: 'true' }>
>

const tone = (rule: SupportRuleRow) =>
  rule.enabled ? 'text-foreground' : 'text-muted-foreground'

/** The position of the rule in the evaluation order; a disabled rule is dimmed. */
export function SupportRankCell({ record }: SupportRuleCellProps) {
  return (
    <span
      className={cn('tabular-nums', tone(record))}
      data-disabled={record.enabled ? undefined : ''}
      data-slot="support-rule-rank"
    >
      {record.position}
    </span>
  )
}

/** The icon, the name and the description of the rule. */
export function SupportRuleCell({ record }: SupportRuleCellProps) {
  const Icon = ruleIcons[record.icon]

  return (
    <div
      className="flex min-w-0 items-center gap-3"
      data-disabled={record.enabled ? undefined : ''}
    >
      <IconFrame shape="rounded" size="sm">
        <Icon aria-hidden="true" />
      </IconFrame>
      <span className="grid min-w-0 gap-0.5">
        <span className={cn('truncate font-medium', tone(record))}>
          {record.name}
        </span>
        <span className="truncate text-muted-foreground">
          {record.description}
        </span>
      </span>
    </div>
  )
}

/** What the rule applies to, read-only; a disabled rule shows it neutral. */
export function SupportScopeCell({ labels, record }: SupportRuleCellProps) {
  const { label, tone: scopeTone = 'neutral' } = record.scope

  return (
    <DataSelect
      ariaLabel={labels.columns.scope}
      options={[
        { label, tone: record.enabled ? scopeTone : 'neutral', value: label },
      ]}
      value={label}
    />
  )
}

function Clause({
  icon: Icon,
  record,
  text,
}: Readonly<{
  icon: ComponentType<{ 'aria-hidden': 'true'; className: string }>
  record: SupportRuleRow
  text: string
}>) {
  return (
    <span className={cn('flex min-w-0 items-center gap-1.5', tone(record))}>
      <Icon aria-hidden="true" className="size-4 shrink-0" />
      <span className="truncate">{text}</span>
    </span>
  )
}

/** The condition of the rule. */
export function SupportConditionCell({ record }: SupportRuleCellProps) {
  return (
    <Clause icon={FunnelSimpleIcon} record={record} text={record.condition} />
  )
}

/** The effect of the rule. */
export function SupportEffectCell({ record }: SupportRuleCellProps) {
  return <Clause icon={LightningIcon} record={record} text={record.effect} />
}

/** How many tickets the rule matched in the period. */
export function SupportMatchesCell({
  locale,
  record,
  texts,
}: SupportRuleCellProps) {
  const matches = formatAmount(record.matches, {
    locale,
    maximumFractionDigits: 0,
    minimumFractionDigits: 0,
    style: 'decimal',
  })

  return (
    <span className={cn('flex items-center gap-1.5', tone(record))}>
      <PulseIcon aria-hidden="true" className="size-4 shrink-0" />
      <span aria-hidden="true" className="font-medium tabular-nums">
        {matches}
      </span>
      <span aria-hidden="true" className="text-muted-foreground">
        {texts.period}
      </span>
      <span className="sr-only">
        {texts.matchesIn.replace('{matches}', matches)}
      </span>
    </span>
  )
}

/** The switch that turns the rule on or off: each toggle reports an `edit` of `enabled`. */
export function SupportEnabledCell({
  record,
  report,
  texts,
}: SupportRuleCellProps) {
  return (
    <Switch
      aria-label={texts.enabledFor.replace('{label}', record.name)}
      checked={record.enabled}
      onCheckedChange={(checked) =>
        report({
          field: 'enabled',
          id: record.id,
          type: 'edit',
          value: checked,
        })
      }
    />
  )
}

/** Restaurar ordem at the end of the toolbar, drawn only when `options.orderChanged` is set and enabled only when it is `true`: reports the `resetOrder` event. */
export function SupportRulesResetOrder({
  options,
  report,
  texts,
}: CollectionSlotProps<
  typeof supportRulesDefinition,
  SupportRulesPartsOptions
>) {
  if (options.orderChanged === undefined) return null
  return (
    <ToolbarButton
      disabled={!options.orderChanged}
      onClick={() =>
        report({ event: 'resetOrder', payload: null, type: 'event' })
      }
      render={<Button type="button" variant="outline" />}
    >
      <ArrowCounterClockwiseIcon aria-hidden="true" />
      {texts.resetOrder}
    </ToolbarButton>
  )
}
