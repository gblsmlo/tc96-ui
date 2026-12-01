import { DateProperty } from '@tc96/ui/patterns/properties/display/date/date-property'
import { SelectProperty } from '@tc96/ui/patterns/properties/display/select/select-property'
import { TextProperty } from '@tc96/ui/patterns/properties/display/text/text-property'
import { cn } from '@tc96/utils'
import {
  DataDate,
  DataOwner,
  DataSelect,
} from '../shared/properties/data-properties'
import type {
  FinanceAccountOption,
  FinanceFieldContext,
  FinanceStageOption,
} from './contexts/definition'
import { parseFinanceAmount } from './finance-options'
import type {
  FinanceDirection,
  FinanceOption,
  FinanceTone,
  FinanceToneText,
} from './types'

const directionClass: Record<FinanceDirection, string | undefined> = {
  in: 'text-success-foreground',
  none: undefined,
  out: undefined,
}

const toneClass: Record<FinanceTone, string> = {
  danger: 'text-destructive-foreground',
  neutral: 'text-muted-foreground',
  warning: 'text-warning-foreground',
}

interface RecordFieldProps {
  context: FinanceFieldContext
  label: string
}

const amountNameOf = (
  context: FinanceFieldContext,
  cents: number,
  direction: FinanceDirection,
) =>
  context.labels.amountName(
    context.formatAmount(Math.abs(cents)).replace(/ /g, ' '),
    direction,
  )

export function FinanceAmountField({
  cents,
  context,
  direction = 'none',
  label,
  named = false,
  onCommit,
}: Readonly<
  RecordFieldProps & {
    cents: number
    direction?: FinanceDirection
    named?: boolean
    onCommit?: (cents: number) => void
  }
>) {
  const className = cn('font-medium tabular-nums', directionClass[direction])
  const text = context.formatAmount(cents, direction)
  const accessibleName = named ? amountNameOf(context, cents, direction) : null

  if (onCommit) {
    const field = (
      <TextProperty
        ariaLabel={label}
        className={directionClass[direction]}
        editing="inline"
        onCommit={(next) => {
          const parsed =
            next === null ? null : parseFinanceAmount(next, context.locale)
          if (parsed !== null && parsed > 0 && parsed !== cents)
            onCommit(parsed)
        }}
        value={text}
        variant="plain"
      />
    )
    if (accessibleName)
      return (
        <fieldset
          aria-label={accessibleName}
          className={cn('m-0 inline-flex min-w-0 border-0 p-0', className)}
          data-direction={direction}
          data-slot="finance-amount"
        >
          {field}
        </fieldset>
      )
    return (
      <span
        className={className}
        data-direction={direction}
        data-slot="finance-amount"
      >
        {field}
      </span>
    )
  }

  if (accessibleName)
    return (
      <span
        aria-label={accessibleName}
        className={className}
        data-direction={direction}
        data-slot="finance-amount"
        role="img"
      >
        {text}
      </span>
    )
  return (
    <span
      className={className}
      data-direction={direction}
      data-slot="finance-amount"
    >
      {text}
    </span>
  )
}

export function FinanceDueField({
  context,
  label,
  onChange,
  overdue = false,
  value,
}: Readonly<
  RecordFieldProps & {
    onChange?: (dueOn: string) => void
    overdue?: boolean
    value: string
  }
>) {
  const { labels, locale, timeZone } = context
  if (!onChange)
    return (
      <DataDate
        ariaLabel={label}
        fallback={labels.noValue}
        locale={locale}
        overdue={overdue}
        timeZone={timeZone}
        value={value}
        variant="plain"
      />
    )
  return (
    <DateProperty
      ariaLabel={label}
      isOverdue={overdue}
      labels={{ fallback: labels.noValue }}
      locale={locale}
      onValueChange={(next) => {
        if (next) onChange(next.slice(0, 10))
      }}
      timeZone={timeZone}
      value={value}
      variant="plain"
    />
  )
}

export function FinanceDateField({
  context,
  label,
  value,
}: Readonly<RecordFieldProps & { value: string | null }>) {
  return (
    <DataDate
      ariaLabel={label}
      fallback={context.labels.noValue}
      locale={context.locale}
      timeZone={context.timeZone}
      value={value}
      variant="plain"
    />
  )
}

export function FinanceToneTextField({
  value,
}: Readonly<{ value: FinanceToneText | null }>) {
  if (!value) return null
  return (
    <span
      className={toneClass[value.tone]}
      data-slot="finance-tone-text"
      data-tone={value.tone}
    >
      {value.label}
    </span>
  )
}

export function FinanceTextField({
  value,
}: Readonly<{ value: number | string | null }>) {
  if (value === null || value === '') return null
  return (
    <span className="block min-w-0 truncate" title={String(value)}>
      {value}
    </span>
  )
}

export function FinanceStageField({
  context,
  fallbackToCanEdit = false,
  label,
  options,
  record,
  value,
}: Readonly<{
  context: FinanceFieldContext
  fallbackToCanEdit?: boolean
  label: string
  options: readonly FinanceStageOption[]
  record: { canEdit?: boolean; canEditStatus?: boolean; id: string }
  value: string | null
}>) {
  const { onStageChange } = context
  if (value === null) return null
  const editable =
    record.canEditStatus ?? (fallbackToCanEdit ? record.canEdit : false)
  return (
    <DataSelect<string>
      ariaLabel={label}
      onChange={
        onStageChange && editable
          ? (next) => {
              if (next !== value) onStageChange(record.id, next)
            }
          : undefined
      }
      options={options.map((option) => ({
        icon: option.icon,
        label: option.label,
        tone: option.tone,
        value: option.id,
      }))}
      value={value}
      variant="plain"
    />
  )
}

export function FinanceOwnerField({
  context,
  label,
  onChange,
  value,
}: Readonly<
  RecordFieldProps & {
    onChange?: (ownerId: string) => void
    value: string | null
  }
>) {
  return (
    <DataOwner
      ariaLabel={label}
      onChange={
        onChange
          ? (ownerId) => {
              if (ownerId !== value) onChange(ownerId)
            }
          : undefined
      }
      owners={context.owners}
      placeholder={context.labels.unassigned}
      value={value}
      variant="plain"
    />
  )
}

export function FinanceCatalogField({
  context,
  label,
  options,
  value,
}: Readonly<
  RecordFieldProps & {
    options: readonly FinanceOption[]
    value: string | null
  }
>) {
  const text = options.find((option) => option.id === value)?.label ?? null
  return (
    <TextProperty
      ariaLabel={label}
      labels={{ fallback: context.labels.noValue }}
      value={text}
      variant="plain"
    />
  )
}

export function FinanceSelectField({
  emptyLabel,
  context,
  label,
  onChange,
  options,
  value,
}: Readonly<
  RecordFieldProps & {
    emptyLabel: string
    onChange?: (id: string | null) => void
    options: readonly FinanceAccountOption[]
    value: string | null
  }
>) {
  return (
    <SelectProperty
      allowEmpty
      ariaLabel={label}
      labels={{ emptyOption: emptyLabel, fallback: context.labels.noValue }}
      onValueChange={
        onChange
          ? (next) => {
              if (next !== value) onChange(next)
            }
          : undefined
      }
      options={options.map((option) => ({
        icon: option.icon,
        label: option.label,
        value: option.id,
      }))}
      readOnly={!onChange}
      value={value}
      variant="plain"
    />
  )
}
