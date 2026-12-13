import { ptBR } from '@daypicker/react/locale'
import { XIcon } from '@phosphor-icons/react'
import { Button } from '@tc96/primitives/button'
import { DateProperty } from '@tc96/patterns/properties/display/date/date-property'
import { Spinner } from '@tc96/primitives/spinner'
import { type ReactNode, useEffect, useRef } from 'react'
import {
  financeRecordDayDisplay,
  serializeFinanceRecordDay,
} from './calendar-day'
import { FinanceRecordMoney } from './finance-record-controls'
import { formatCents } from './money'
import type { FinanceRecordFormat } from './options'
import type {
  FinanceRecordDialogAlvaraDivision,
  FinanceRecordDialogAlvaraPreviewInput,
  FinanceRecordDialogLabels,
} from './types'
import { financeRecordDialogVariants } from './variants'

interface FinanceRecordAlvaraDivisionProps {
  delayMs: number
  division: FinanceRecordDialogAlvaraDivision | undefined
  format: FinanceRecordFormat
  input: FinanceRecordDialogAlvaraPreviewInput | null
  labels: FinanceRecordDialogLabels
  loading: boolean
  onChange: (division: FinanceRecordDialogAlvaraDivision) => void
  onPreview: (input: FinanceRecordDialogAlvaraPreviewInput) => void
  requestedKey: string | null
}

export const alvaraPreviewKey = (
  input: FinanceRecordDialogAlvaraPreviewInput | null,
) => (input ? JSON.stringify(input) : null)

function Line({
  children,
  label,
}: Readonly<{ children: ReactNode; label: string }>) {
  return (
    <li className={financeRecordDialogVariants({ part: 'divisionLine' })}>
      <span>{label}</span>
      <span className={financeRecordDialogVariants({ part: 'divisionValues' })}>
        {children}
      </span>
    </li>
  )
}

/** The preview of how an alvará is divided (reimbursements, success fee, sucumbência and remainder), requested through `onPreview` after a delay. Internal to `FinanceRecordDialog`. */
export function FinanceRecordAlvaraDivision({
  delayMs,
  division,
  format,
  input,
  labels,
  loading,
  onChange,
  onPreview,
  requestedKey,
}: Readonly<FinanceRecordAlvaraDivisionProps>) {
  const text = {
    ...labels.division,
    dateClear: labels.dateClear,
  }
  const key = alvaraPreviewKey(input)

  const latest = useRef({ input, onPreview })
  useEffect(() => {
    latest.current = { input, onPreview }
  })

  useEffect(() => {
    if (key === null || key === requestedKey) return
    const timer = setTimeout(() => {
      const { input: current, onPreview: preview } = latest.current
      if (current && alvaraPreviewKey(current) === key) preview(current)
    }, delayMs)
    return () => clearTimeout(timer)
  }, [delayMs, key, requestedKey])

  if (loading)
    return (
      <output className={financeRecordDialogVariants({ part: 'hint' })}>
        <Spinner /> {text.loading}
      </output>
    )
  if (!division) return null

  const money = (
    label: string,
    value: number,
    change: (cents: number) => void,
  ) => (
    <FinanceRecordMoney
      ariaLabel={label}
      fallback={label}
      format={format}
      onChange={(cents) =>
        change(cents !== null && Number.isSafeInteger(cents) ? cents : 0)
      }
      value={value}
    />
  )

  return (
    <section
      aria-label={text.heading}
      className={financeRecordDialogVariants({ part: 'division' })}
    >
      <h3 className={financeRecordDialogVariants({ part: 'optionTitle' })}>
        {text.heading}
      </h3>
      <ol className={financeRecordDialogVariants({ part: 'divisionLines' })}>
        <Line label={text.successFee}>
          {division.successFee.percent === null ? null : (
            <span className={financeRecordDialogVariants({ part: 'hint' })}>
              {division.successFee.percent}%
            </span>
          )}
          {money(text.successFee, division.successFee.amountCents, (cents) =>
            onChange({
              ...division,
              successFee: {
                amountCents: cents,
                percent:
                  cents === division.successFee.amountCents
                    ? division.successFee.percent
                    : null,
              },
            }),
          )}
        </Line>
        {division.reimbursements.map((item) => (
          <Line
            key={item.entryId}
            label={`${text.reimbursement}: ${item.label}`}
          >
            <span>{formatCents(item.amountCents, format)}</span>
            <Button
              aria-label={text.remove(item.label)}
              onClick={() =>
                onChange({
                  ...division,
                  reimbursements: division.reimbursements.filter(
                    ({ entryId }) => entryId !== item.entryId,
                  ),
                })
              }
              size="icon-xs"
              type="button"
              variant="ghost"
            >
              <XIcon aria-hidden />
            </Button>
          </Line>
        ))}
        {division.sucumbencia ? (
          <Line label={text.sucumbencia}>
            {money(
              text.sucumbencia,
              division.sucumbencia.amountCents,
              (cents) =>
                onChange({
                  ...division,
                  sucumbencia: division.sucumbencia && {
                    ...division.sucumbencia,
                    amountCents: cents,
                  },
                }),
            )}
          </Line>
        ) : null}
        <Line label={text.remainder}>
          {money(text.remainder, division.remainder.amountCents, (cents) =>
            onChange({
              ...division,
              remainder: { ...division.remainder, amountCents: cents },
            }),
          )}
        </Line>
        <Line label={text.dueOn}>
          <DateProperty
            ariaLabel={text.dueOn}
            calendarLocale={ptBR}
            labels={{
              clear: text.dateClear,
              fallback: labels.fields.dueOn.fallback,
            }}
            locale={format.locale}
            onValueChange={(dueOn) =>
              onChange({
                ...division,
                remainder: { ...division.remainder, dueOn: dueOn ?? '' },
              })
            }
            serializeDate={serializeFinanceRecordDay}
            {...financeRecordDayDisplay(
              division.remainder.dueOn || null,
              format.timeZone,
            )}
            variant="plain"
          />
        </Line>
      </ol>
    </section>
  )
}
