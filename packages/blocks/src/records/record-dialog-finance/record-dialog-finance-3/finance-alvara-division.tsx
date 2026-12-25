'use client'

import {
  type RecordPropertyDisplayLabels,
  type RecordPropertyRawValue,
  RecordPropertyValue,
} from '@tc96/patterns/properties/composition/record-property-value/record-property-value'
import { RecordGroup } from '@tc96/patterns/record-group/composition/record-group/record-group'
import { RecordGroupRow } from '@tc96/patterns/record-group/composition/record-group-row/record-group-row'
import { useEffect, useRef } from 'react'
import type { FinanceRecordDialogLabels } from '../../shared/record-dialog/finance-labels'
import type {
  FinanceRecordDialogAlvaraDivision,
  FinanceRecordDialogAlvaraPreviewInput,
} from '../../shared/record-dialog/finance-types'
import { formatCents } from '../../shared/record-dialog/finance-values'
import { alvaraPreviewKey } from './alvara-preview'

interface FinanceAlvaraDivisionProps {
  currency: string
  delayMs: number
  displayLabels: RecordPropertyDisplayLabels
  division: FinanceRecordDialogAlvaraDivision | undefined
  error?: string
  input: FinanceRecordDialogAlvaraPreviewInput | null
  labels: FinanceRecordDialogLabels['division']
  loading: boolean
  locale: string
  onChange: (division: FinanceRecordDialogAlvaraDivision) => void
  onPreview: (input: FinanceRecordDialogAlvaraPreviewInput) => void
  onReimbursementChange: (entryId: string | null) => void
  reimbursementEntryId: string | null
  reimbursements: FinanceRecordDialogAlvaraDivision['reimbursements']
  requestedKey: string | null
  timeZone?: string
}

const centsOf = (value: RecordPropertyRawValue) =>
  typeof value === 'number' && Number.isSafeInteger(value) ? value : 0

const moneyProperty = (id: string, label: string, currency: string) =>
  ({ currency, id, kind: 'money', label }) as const

/** The division of a court payout under the last step of `RecordDialogFinance3`: Success fee, the reimbursement chosen among `reimbursements` (none by default), Award of legal fees, Payout to client and its due date, each amount editable, requesting the division through `onPreview` after `delayMs` once the input changes. Internal to `RecordDialogFinance3`. */
export function FinanceAlvaraDivision({
  currency,
  delayMs,
  displayLabels,
  division,
  error,
  input,
  labels: text,
  loading,
  locale,
  onChange,
  onPreview,
  onReimbursementChange,
  reimbursementEntryId,
  reimbursements,
  requestedKey,
  timeZone,
}: Readonly<FinanceAlvaraDivisionProps>) {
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

  if (!loading && !division && !error) return null

  return (
    <RecordGroup
      collapsible={false}
      error={error}
      loading={loading}
      loadingLabel={text.loading}
      title={text.heading}
    >
      {division ? (
        <>
          <RecordGroupRow label={text.successFee}>
            <RecordPropertyValue
              labels={displayLabels}
              locale={locale}
              onValueChange={(value) => {
                const cents = centsOf(value)
                onChange({
                  ...division,
                  successFee: {
                    amountCents: cents,
                    percent:
                      cents === division.successFee.amountCents
                        ? division.successFee.percent
                        : null,
                  },
                })
              }}
              property={moneyProperty('successFee', text.successFee, currency)}
              value={division.successFee.amountCents}
            />
          </RecordGroupRow>
          {reimbursements.length > 0 ? (
            <RecordGroupRow label={text.reimbursement}>
              <RecordPropertyValue
                labels={{
                  ...displayLabels,
                  select: {
                    ...displayLabels.select,
                    emptyOption: text.noReimbursement,
                  },
                }}
                locale={locale}
                onValueChange={(value) =>
                  onReimbursementChange(
                    typeof value === 'string' && value !== '' ? value : null,
                  )
                }
                property={{
                  allowEmpty: true,
                  id: 'reimbursement',
                  kind: 'select',
                  label: text.reimbursement,
                  options: reimbursements.map((item) => ({
                    label: `${item.label} · ${formatCents(item.amountCents, { currency, locale })}`,
                    value: item.entryId,
                  })),
                  placeholder: text.noReimbursement,
                }}
                value={reimbursementEntryId}
              />
            </RecordGroupRow>
          ) : null}
          {division.sucumbencia ? (
            <RecordGroupRow label={text.sucumbencia}>
              <RecordPropertyValue
                labels={displayLabels}
                locale={locale}
                onValueChange={(value) =>
                  onChange({
                    ...division,
                    sucumbencia: division.sucumbencia && {
                      ...division.sucumbencia,
                      amountCents: centsOf(value),
                    },
                  })
                }
                property={moneyProperty(
                  'sucumbencia',
                  text.sucumbencia,
                  currency,
                )}
                value={division.sucumbencia.amountCents}
              />
            </RecordGroupRow>
          ) : null}
          <RecordGroupRow label={text.remainder}>
            <RecordPropertyValue
              labels={displayLabels}
              locale={locale}
              onValueChange={(value) =>
                onChange({
                  ...division,
                  remainder: {
                    ...division.remainder,
                    amountCents: centsOf(value),
                  },
                })
              }
              property={moneyProperty('remainder', text.remainder, currency)}
              value={division.remainder.amountCents}
            />
          </RecordGroupRow>
          <RecordGroupRow label={text.dueOn}>
            <RecordPropertyValue
              labels={displayLabels}
              locale={locale}
              onValueChange={(value) =>
                onChange({
                  ...division,
                  remainder: {
                    ...division.remainder,
                    dueOn: typeof value === 'string' ? value : '',
                  },
                })
              }
              property={{
                calendarDay: true,
                id: 'remainderDueOn',
                kind: 'date',
                label: text.dueOn,
              }}
              showEmptyLabel
              timeZone={timeZone}
              value={division.remainder.dueOn || null}
            />
          </RecordGroupRow>
        </>
      ) : null}
    </RecordGroup>
  )
}
