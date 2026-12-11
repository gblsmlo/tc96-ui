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
  FinanceAccountTexts,
} from './finance-accounts'
import { parseFinanceAmount } from './finance-options'
import type {
  FinanceDirection,
  FinanceOption,
  FinancePartsOptions,
  FinancePerson,
  FinanceStageOption,
  FinanceTone,
  FinanceToneText,
} from './types'

/** The texts every finance cell reads, which `financeTexts` puts in each definition. */
export interface FinanceCellTexts extends FinanceAccountTexts {
  amountIn: string
  amountOut: string
  noValue: string
}

/** The part of the cell props a finance field reads; a cell passes its own props. */
export interface FinanceCell {
  locale: string
  options: Pick<FinancePartsOptions, 'formatAmount'>
  texts: FinanceCellTexts
  timeZone?: string
}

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

const amountNameOf = (
  { options, texts }: FinanceCell,
  cents: number,
  direction: FinanceDirection,
) => {
  const amount = options.formatAmount(Math.abs(cents)).replace(/ /g, ' ')
  if (direction === 'in') return texts.amountIn.replace('{amount}', amount)
  if (direction === 'out') return texts.amountOut.replace('{amount}', amount)
  return amount
}

/** Renders the title of a `Finance` record. */
export function FinanceTitleCell({
  record,
}: Readonly<{
  /** Any record with a `title`; the cell reads nothing else. */
  record: { title: string }
}>) {
  return <span className="min-w-0 truncate font-medium">{record.title}</span>
}

/** Renders the amount value of a `Finance` record as a property display. Takes prepared values; it never fetches or edits them. */
export function FinanceAmountField({
  cell,
  cents,
  direction = 'none',
  label,
  named = false,
  onCommit,
}: Readonly<{
  /** The props of the cell that renders the field. */
  cell: FinanceCell
  /** Amount in integer cents. */
  cents: number
  /** Whether the amount is money in or money out. */
  direction?: FinanceDirection
  /** Accessible name of the element. */
  label: string
  /** Names the amount with its direction (Entrada de, Saída de). */
  named?: boolean
  /** Called with the edited value when the user commits it. */
  onCommit?: (cents: number) => void
}>) {
  const className = cn('font-medium tabular-nums', directionClass[direction])
  const text = cell.options.formatAmount(cents, direction)
  const accessibleName = named ? amountNameOf(cell, cents, direction) : null

  if (onCommit) {
    const field = (
      <TextProperty
        ariaLabel={label}
        className={directionClass[direction]}
        editing="inline"
        onCommit={(next) => {
          const parsed =
            next === null ? null : parseFinanceAmount(next, cell.locale)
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

/** Renders the due value of a `Finance` record as a property display. Takes prepared values; it never fetches or edits them. */
export function FinanceDueField({
  cell,
  label,
  onChange,
  overdue = false,
  value,
}: Readonly<{
  /** The props of the cell that renders the field. */
  cell: FinanceCell
  /** Accessible name of the element. */
  label: string
  /** Called with the new value when the user changes it. */
  onChange?: (dueOn: string) => void
  /** Marks the value as overdue. */
  overdue?: boolean
  /** The current value. */
  value: string
}>) {
  const { locale, texts, timeZone } = cell
  if (!onChange)
    return (
      <DataDate
        ariaLabel={label}
        fallback={texts.noValue}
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
      labels={{ fallback: texts.noValue }}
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

/** Renders the date value of a `Finance` record as a property display. Takes prepared values; it never fetches or edits them. */
export function FinanceDateField({
  cell,
  label,
  value,
}: Readonly<{
  /** The props of the cell that renders the field. */
  cell: FinanceCell
  /** Accessible name of the element. */
  label: string
  /** The current value. */
  value: string | null
}>) {
  return (
    <DataDate
      ariaLabel={label}
      fallback={cell.texts.noValue}
      locale={cell.locale}
      timeZone={cell.timeZone}
      value={value}
      variant="plain"
    />
  )
}

/** Renders the tone text value of a `Finance` record as a property display. Takes prepared values; it never fetches or edits them. */
export function FinanceToneTextField({
  value,
}: Readonly<{
  /** The current value. */
  value: FinanceToneText | null
}>) {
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

/** Renders the text value of a `Finance` record as a property display. Takes prepared values; it never fetches or edits them. */
export function FinanceTextField({
  value,
}: Readonly<{
  /** The current value. */
  value: number | string | null
}>) {
  if (value === null || value === '') return null
  return (
    <span className="block min-w-0 truncate" title={String(value)}>
      {value}
    </span>
  )
}

/** Renders the lifecycle stage of a `Finance` record; it offers the options only with `onChange`. */
export function FinanceStageField({
  label,
  onChange,
  options,
  value,
}: Readonly<{
  /** Accessible name of the element. */
  label: string
  /** Called with the chosen stage when it differs from `value`; the caller passes it only when the record may change. */
  onChange?: (stage: string) => void
  /** Options of the control as `{ id, label }` items. */
  options: readonly FinanceStageOption[]
  /** The current value. */
  value: string | null
}>) {
  if (value === null) return null
  return (
    <DataSelect<string>
      ariaLabel={label}
      onChange={
        onChange
          ? (next) => {
              if (next !== value) onChange(next)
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

/** Renders the owner value of a `Finance` record as a property display. Takes prepared values; it never fetches or edits them. */
export function FinanceOwnerField({
  label,
  onChange,
  owners,
  placeholder,
  value,
}: Readonly<{
  /** Accessible name of the element. */
  label: string
  /** Called with the new value when the user changes it. */
  onChange?: (ownerId: string) => void
  /** The people the field shows and offers. */
  owners: readonly FinancePerson[]
  /** Text shown when there is no owner. */
  placeholder: string
  /** The current value. */
  value: string | null
}>) {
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
      owners={owners}
      placeholder={placeholder}
      value={value}
      variant="plain"
    />
  )
}

/** Renders the catalog value of a `Finance` record as a property display. Takes prepared values; it never fetches or edits them. */
export function FinanceCatalogField({
  cell,
  label,
  options,
  value,
}: Readonly<{
  /** The props of the cell that renders the field. */
  cell: FinanceCell
  /** Accessible name of the element. */
  label: string
  /** Options of the control as `{ id, label }` items. */
  options: readonly FinanceOption[]
  /** The current value. */
  value: string | null
}>) {
  const text = options.find((option) => option.id === value)?.label ?? null
  return (
    <TextProperty
      ariaLabel={label}
      labels={{ fallback: cell.texts.noValue }}
      value={text}
      variant="plain"
    />
  )
}

/** Renders the select value of a `Finance` record as a property display. Takes prepared values; it never fetches or edits them. */
export function FinanceSelectField({
  cell,
  emptyLabel,
  label,
  onChange,
  options,
  value,
}: Readonly<{
  /** The props of the cell that renders the field. */
  cell: FinanceCell
  /** Text shown when there is no value. */
  emptyLabel: string
  /** Accessible name of the element. */
  label: string
  /** Called with the new value when the user changes it. */
  onChange?: (id: string | null) => void
  /** Options of the control as `{ id, label }` items. */
  options: readonly FinanceAccountOption[]
  /** The current value. */
  value: string | null
}>) {
  return (
    <SelectProperty
      allowEmpty
      ariaLabel={label}
      labels={{ emptyOption: emptyLabel, fallback: cell.texts.noValue }}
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
