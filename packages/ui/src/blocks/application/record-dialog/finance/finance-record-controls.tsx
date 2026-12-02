import { ptBR } from '@daypicker/react/locale'
import { defaultPropertyLabels } from '@tc96/ui/patterns/properties/core'
import { DateProperty } from '@tc96/ui/patterns/properties/display/date/date-property'
import { PersonProperty } from '@tc96/ui/patterns/properties/display/person/person-property'
import { SelectProperty } from '@tc96/ui/patterns/properties/display/select/select-property'
import { TextProperty } from '@tc96/ui/patterns/properties/display/text/text-property'
import { Switch } from '@tc96/ui/switch'
import { useId, useState } from 'react'
import {
  financeRecordDayDisplay,
  financeRecordDayLimit,
  serializeFinanceRecordDay,
} from './calendar-day'
import type { FinanceRecordDialogRow } from './contexts/definition'
import { FinanceRecordFiles } from './finance-record-files'
import { formatCents, parseCents, parseWhole } from './money'
import type {
  FinanceRecordCatalogs,
  FinanceRecordDraftValue,
  FinanceRecordFormat,
} from './options'
import type {
  FinanceRecordDialogLabels,
  FinanceRecordDialogPerson,
  FinanceRecordDialogText,
} from './types'
import { financeRecordDialogVariants } from './variants'

interface FinanceRecordControlProps {
  catalogs: FinanceRecordCatalogs
  format: FinanceRecordFormat
  labels: FinanceRecordDialogLabels
  lock?: string
  onChange: (value: FinanceRecordDraftValue) => void
  row: FinanceRecordDialogRow
  text: FinanceRecordDialogText
  value: FinanceRecordDraftValue
}

interface ParsedTextProps {
  ariaLabel: string
  fallback: string
  format: (value: number) => string
  onChange: (value: number | null) => void
  parse: (text: string | null) => number | null
  value: number | null
}

function ParsedText({
  ariaLabel,
  fallback,
  format,
  onChange,
  parse,
  value,
}: Readonly<ParsedTextProps>) {
  const [typed, setTyped] = useState<string | null>(null)
  const shown =
    value === null ? null : Number.isNaN(value) ? typed : format(value)

  return (
    <TextProperty
      ariaLabel={ariaLabel}
      editing="inline"
      labels={{ ...defaultPropertyLabels.text, fallback }}
      onCommit={(next) => {
        const parsed = parse(next)
        setTyped(parsed !== null && Number.isNaN(parsed) ? next : null)
        onChange(parsed)
      }}
      value={shown}
      variant="plain"
    />
  )
}

interface FinanceRecordMoneyProps {
  ariaLabel: string
  fallback: string
  format: FinanceRecordFormat
  onChange: (cents: number | null) => void
  value: number | null
}

/** A text control that parses and formats an amount in cents. Internal to `FinanceRecordDialog`. */
export function FinanceRecordMoney({
  ariaLabel,
  fallback,
  format,
  onChange,
  value,
}: Readonly<FinanceRecordMoneyProps>) {
  return (
    <ParsedText
      ariaLabel={ariaLabel}
      fallback={fallback}
      format={(cents) => formatCents(cents, format)}
      onChange={onChange}
      parse={parseCents}
      value={value}
    />
  )
}

/** Renders the control of one row of a finance form (text, money, select, date, person, toggle or files) from its row definition. Internal to `FinanceRecordDialog`. */
export function FinanceRecordControl({
  catalogs,
  format,
  labels,
  lock,
  onChange,
  row,
  text,
  value,
}: Readonly<FinanceRecordControlProps>) {
  const single = typeof value === 'string' ? value : null
  const options = row.catalog ? (catalogs[row.catalog] ?? []) : []
  const hintId = useId()

  if (row.control === 'toggle') {
    return (
      <>
        <Switch
          aria-describedby={lock ? hintId : undefined}
          aria-label={text.label}
          checked={value === true && !lock}
          disabled={Boolean(lock)}
          onCheckedChange={onChange}
        />
        {lock ? (
          <span
            className={financeRecordDialogVariants({ part: 'hint' })}
            id={hintId}
          >
            {lock}
          </span>
        ) : null}
      </>
    )
  }
  if (row.control === 'person')
    return (
      <PersonProperty
        ariaLabel={text.label}
        onValueChange={onChange}
        options={options as readonly FinanceRecordDialogPerson[]}
        placeholder={text.fallback}
        value={single}
        variant="plain"
      />
    )
  if (row.control === 'select')
    return (
      <SelectProperty
        ariaLabel={text.label}
        onValueChange={onChange}
        options={options as never}
        placeholder={text.fallback}
        value={single}
        variant="plain"
      />
    )
  if (row.control === 'money')
    return (
      <FinanceRecordMoney
        ariaLabel={text.label}
        fallback={text.fallback}
        format={format}
        onChange={onChange}
        value={typeof value === 'number' ? value : null}
      />
    )
  if (row.control === 'integer')
    return (
      <ParsedText
        ariaLabel={text.label}
        fallback={text.fallback}
        format={String}
        onChange={onChange}
        parse={parseWhole}
        value={typeof value === 'number' ? value : null}
      />
    )
  if (row.control === 'date') {
    const limit = row.maxToday ? financeRecordDayLimit(format.today) : null
    return (
      <DateProperty
        ariaLabel={text.label}
        calendarLocale={ptBR}
        calendarProps={limit ? { disabled: { after: limit } } : undefined}
        labels={{
          ...defaultPropertyLabels.date,
          clear: labels.dateClear,
          fallback: text.fallback,
        }}
        locale={format.locale}
        onValueChange={onChange}
        serializeDate={serializeFinanceRecordDay}
        {...financeRecordDayDisplay(single, format.timeZone)}
        variant="plain"
      />
    )
  }
  if (row.control === 'files')
    return (
      <FinanceRecordFiles
        ariaLabel={text.label}
        files={Array.isArray(value) ? (value as readonly File[]) : []}
        labels={labels.files}
        onChange={onChange}
      />
    )
  return (
    <TextProperty
      ariaLabel={text.label}
      editing="inline"
      labels={{ ...defaultPropertyLabels.text, fallback: text.fallback }}
      onCommit={onChange}
      value={single}
      variant="plain"
    />
  )
}
