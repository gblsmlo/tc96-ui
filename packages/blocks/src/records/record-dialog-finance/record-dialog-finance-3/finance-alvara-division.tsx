'use client'

import {
  type RecordPropertyDisplayLabels,
  type RecordPropertyRawValue,
  RecordPropertyValue,
} from '@tc96/patterns/properties/composition/record-property-value/record-property-value'
import { RecordGroup } from '@tc96/patterns/records/record-group/composition/record-group/record-group'
import { RecordGroupRow } from '@tc96/patterns/records/record-group/composition/record-group-row/record-group-row'
import { useEffect, useRef } from 'react'
import type { FinanceRecordDialogLabels } from '../../shared/record-dialog/finance-labels'
import type {
  FinanceRecordDialogAlvaraDivision,
  FinanceRecordDialogAlvaraPreviewInput,
} from '../../shared/record-dialog/finance-types'
import { formatCents } from '../../shared/record-dialog/finance-values'
import { alvaraPreviewKey } from './alvara-preview'
import { financeAlvaraDivisionSchema } from './finance-alvara-division-schema-ui'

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

function withValue(
  division: FinanceRecordDialogAlvaraDivision,
  id: string,
  value: RecordPropertyRawValue,
): FinanceRecordDialogAlvaraDivision {
  const { remainder, successFee, sucumbencia } = division
  const amountCents = centsOf(value)
  switch (id) {
    case 'successFee':
      return {
        ...division,
        successFee: {
          amountCents,
          percent:
            amountCents === successFee.amountCents ? successFee.percent : null,
        },
      }
    case 'sucumbencia':
      return {
        ...division,
        sucumbencia: sucumbencia && { ...sucumbencia, amountCents },
      }
    case 'remainder':
      return { ...division, remainder: { ...remainder, amountCents } }
    default:
      return {
        ...division,
        remainder: {
          ...remainder,
          dueOn: typeof value === 'string' ? value : '',
        },
      }
  }
}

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

  const values: Readonly<Record<string, RecordPropertyRawValue | undefined>> = {
    dueOn: division?.remainder.dueOn || null,
    reimbursement: reimbursements.length > 0 ? reimbursementEntryId : undefined,
    remainder: division?.remainder.amountCents,
    successFee: division?.successFee.amountCents,
    sucumbencia: division?.sucumbencia?.amountCents,
  }
  const rows = financeAlvaraDivisionSchema(text, currency).properties.filter(
    ({ id }) => values[id] !== undefined,
  )

  return (
    <RecordGroup
      collapsible={false}
      error={error}
      loading={loading}
      loadingLabel={text.loading}
      title={text.heading}
    >
      {division
        ? rows.map((property) => (
            <RecordGroupRow key={property.id} label={property.label}>
              <RecordPropertyValue
                variant="plain"
                labels={
                  property.id === 'reimbursement'
                    ? {
                        ...displayLabels,
                        select: {
                          ...displayLabels.select,
                          emptyOption: text.noReimbursement,
                        },
                      }
                    : displayLabels
                }
                locale={locale}
                onValueChange={(value) => {
                  if (property.id === 'reimbursement')
                    onReimbursementChange(
                      typeof value === 'string' && value !== '' ? value : null,
                    )
                  else onChange(withValue(division, property.id, value))
                }}
                options={
                  property.id === 'reimbursement'
                    ? reimbursements.map((item) => ({
                        label: `${item.label} · ${formatCents(item.amountCents, { currency, locale })}`,
                        value: item.entryId,
                      }))
                    : undefined
                }
                property={property}
                showEmptyLabel={property.kind === 'date'}
                timeZone={timeZone}
                value={values[property.id] ?? null}
              />
            </RecordGroupRow>
          ))
        : null}
    </RecordGroup>
  )
}
