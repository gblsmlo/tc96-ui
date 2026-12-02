import {
  ClockIcon,
  DotsThreeIcon,
  FunnelSimpleIcon,
  LightningIcon,
  PulseIcon,
  SlidersHorizontalIcon,
  TagIcon,
  UsersIcon,
  WarningIcon,
} from '@phosphor-icons/react'
import { Button } from '@tc96/ui/button'
import { IconFrame } from '@tc96/ui/icon-frame'
import { Menu, MenuItem, MenuPopup, MenuTrigger } from '@tc96/ui/menu'
import { Switch } from '@tc96/ui/switch'
import { cn } from '@tc96/utils'
import type { ComponentType } from 'react'
import { DataSelect } from '../../shared/properties/data-properties'
import type { TableFormatter } from '../../shared/table/format'
import type {
  Support4Labels,
  Support4RowAction,
  Support4Rule,
  Support4RuleIcon,
} from './types'

const ruleIcons = {
  alert: WarningIcon,
  clock: ClockIcon,
  people: UsersIcon,
  sliders: SlidersHorizontalIcon,
  tag: TagIcon,
} as const satisfies Record<
  Support4RuleIcon,
  ComponentType<{ 'aria-hidden'?: 'true' }>
>

const tone = (rule: Support4Rule) =>
  rule.enabled ? 'text-foreground' : 'text-muted-foreground'

/**
 * Cell with the position of a rule in the evaluation order; a disabled rule is
 * dimmed.
 */
export function RankCell({
  position,
  rule,
}: Readonly<{
  /** Position of the rule in the evaluation order, starting at 1. */
  position: number
  /** The rule at this position; a disabled rule is dimmed. */
  rule: Support4Rule
}>) {
  return (
    <span
      className={cn('tabular-nums', tone(rule))}
      data-disabled={rule.enabled ? undefined : ''}
      data-slot="support-4-rank"
    >
      {position}
    </span>
  )
}

/** Cell with the icon, the name and the description of a rule. */
export function RuleCell({
  rule,
}: Readonly<{
  /** The rule whose name and description the cell shows. */
  rule: Support4Rule
}>) {
  const Icon = ruleIcons[rule.icon]

  return (
    <div
      className="flex min-w-0 items-center gap-3"
      data-disabled={rule.enabled ? undefined : ''}
    >
      <IconFrame shape="rounded" size="sm">
        <Icon aria-hidden="true" />
      </IconFrame>
      <span className="grid min-w-0 gap-0.5">
        <span className={cn('truncate font-medium', tone(rule))}>
          {rule.name}
        </span>
        <span className="truncate text-muted-foreground">
          {rule.description}
        </span>
      </span>
    </div>
  )
}

/** Read-only select that shows what a rule applies to. */
export function ScopeCell({
  ariaLabel,
  rule,
}: Readonly<{
  /**
   * Accessible name of the select, built from the column label and the rule name.
   */
  ariaLabel: string
  /** The rule whose scope the select shows. */
  rule: Support4Rule
}>) {
  const { label, tone = 'neutral' } = rule.scope

  return (
    <DataSelect
      ariaLabel={ariaLabel}
      options={[{ label, tone: rule.enabled ? tone : 'neutral', value: label }]}
      value={label}
    />
  )
}

/** Cell with the condition or the effect of a rule, with its icon. */
export function ClauseCell({
  kind,
  rule,
}: Readonly<{
  /** Which side of the rule the cell shows: its condition or its effect. */
  kind: 'condition' | 'effect'
  /** The rule whose clause the cell shows. */
  rule: Support4Rule
}>) {
  const Icon = kind === 'condition' ? FunnelSimpleIcon : LightningIcon

  return (
    <span className={cn('flex min-w-0 items-center gap-1.5', tone(rule))}>
      <Icon aria-hidden="true" className="size-4 shrink-0" />
      <span className="truncate">{rule[kind]}</span>
    </span>
  )
}

/** Cell with how many records the rule matched. */
export function MatchesCell({
  formatter,
  labels,
  rule,
}: Readonly<{
  /**
   * Formatter for numbers, currency, percentages and dates, built from `locale`
   * and `currency`.
   */
  formatter: TableFormatter
  /** Resolved texts of the block, with every key present. */
  labels: Support4Labels
  /** The rule whose match count the cell shows. */
  rule: Support4Rule
}>) {
  const matches = formatter.number(rule.matches)

  return (
    <span className={cn('flex items-center gap-1.5', tone(rule))}>
      <PulseIcon aria-hidden="true" className="size-4 shrink-0" />
      <span aria-hidden="true" className="font-medium tabular-nums">
        {matches}
      </span>
      <span aria-hidden="true" className="text-muted-foreground">
        {labels.period}
      </span>
      <span className="sr-only">{labels.matchesIn(matches)}</span>
    </span>
  )
}

/**
 * Switch that turns a rule on or off; disabled while no `onEnabledChange` is
 * passed.
 */
export function EnabledCell({
  labels,
  onEnabledChange,
  rule,
}: Readonly<{
  /** Resolved texts of the block, with every key present. */
  labels: Support4Labels
  /**
   * Makes the rule switch editable; called with the rule id and the new state.
   */
  onEnabledChange?: (ruleId: string, enabled: boolean) => void
  /** The rule the switch turns on or off. */
  rule: Support4Rule
}>) {
  return (
    <Switch
      aria-label={labels.enabledFor(rule.name)}
      checked={rule.enabled}
      disabled={!onEnabledChange}
      onCheckedChange={(checked) => onEnabledChange?.(rule.id, checked)}
    />
  )
}

/** Row menu trigger with the actions of a rule. */
export function RowActionsCell({
  actions,
  labels,
  onRowAction,
  rule,
}: Readonly<{
  /** The items of the row menu. */
  actions: Support4RowAction[]
  /** Resolved texts of the block, with every key present. */
  labels: Support4Labels
  /** Called with the chosen action id and the rule id. */
  onRowAction: (actionId: string, ruleId: string) => void
  /** The rule the menu acts on. */
  rule: Support4Rule
}>) {
  return (
    <Menu>
      <MenuTrigger
        aria-label={labels.rowActionsFor(rule.name)}
        render={<Button size="icon-sm" variant="ghost" />}
      >
        <DotsThreeIcon aria-hidden="true" />
      </MenuTrigger>
      <MenuPopup align="end">
        {actions.map((action) => (
          <MenuItem
            key={action.id}
            onClick={() => onRowAction(action.id, rule.id)}
            variant={action.destructive ? 'destructive' : undefined}
          >
            {action.label}
          </MenuItem>
        ))}
      </MenuPopup>
    </Menu>
  )
}
