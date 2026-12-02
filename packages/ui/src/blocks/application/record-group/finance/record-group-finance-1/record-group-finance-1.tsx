'use client'

import { Button } from '@tc96/ui/button'
import { formatDate, parseIsoDate } from '@tc96/ui/helpers/date'
import type {
  DatePropertyLabels,
  SelectPropertyLabels,
} from '@tc96/ui/patterns/properties/core'
import { DateProperty } from '@tc96/ui/patterns/properties/display/date/date-property'
import { SelectProperty } from '@tc96/ui/patterns/properties/display/select/select-property'
import { TextProperty } from '@tc96/ui/patterns/properties/display/text/text-property'
import { RecordGroup } from '@tc96/ui/patterns/records/group/composition/record-group/record-group'
import { RecordGroupRow } from '@tc96/ui/patterns/records/group/composition/record-group-row/record-group-row'
import { recordGroupWithoutValueIcon } from '../../shared/classes'
import { defaultRecordGroupBlockLabels } from '../../shared/labels'
import { recordGroupShell } from '../../shared/record-group-shell'
import type {
  RecordGroupBlockLabels,
  RecordGroupBlockProps,
} from '../../shared/types'
import {
  defaultRecordGroupFinance1Catalog,
  type RecordGroupFinance1Catalog,
} from './catalog'

export type RecordGroupFinance1Field = 'dueAt' | 'issuedAt' | 'method'

export interface RecordGroupFinance1Record {
  /** ISO due date, or null. */
  dueAt: string | null
  /** ISO issue date, or null while the charge is not issued. */
  issuedAt: string | null
  /** Value of the chosen payment method, or null. */
  method: string | null
}

export interface RecordGroupFinance1Labels extends RecordGroupBlockLabels {
  date: Partial<DatePropertyLabels>
  fields: Record<RecordGroupFinance1Field, string>
  issue: string
  issuedOn: (date: string) => string
  noMethod: string
  notIssued: string
  reissue: string
  select: Partial<SelectPropertyLabels>
}

export type RecordGroupFinance1LabelsOverride = Partial<
  Omit<RecordGroupFinance1Labels, 'fields'>
> & { fields?: Partial<RecordGroupFinance1Labels['fields']> }

export interface RecordGroupFinance1Props extends RecordGroupBlockProps {
  /** Payment method options; built with `createRecordGroupFinance1Catalog`. */
  catalog?: RecordGroupFinance1Catalog
  /** Overrides for the default English labels; `fields` merges per key. */
  labels?: RecordGroupFinance1LabelsOverride
  /** Locale of the dates. */
  locale?: string
  /** Called when the issue button is pressed; the button stays disabled until a method is chosen. */
  onIssue: () => void
  /** Called with the new payment method value, or null. */
  onMethodChange: (method: string | null) => void
  /** Current method and dates of the charge. */
  record: RecordGroupFinance1Record
  /** Time zone of the dates; defaults to the viewer zone. */
  timeZone?: string
}

export const defaultRecordGroupFinance1Labels: RecordGroupFinance1Labels = {
  ...defaultRecordGroupBlockLabels,
  date: {},
  empty: 'No billing yet',
  fields: {
    dueAt: 'Due',
    issuedAt: 'Issued',
    method: 'Method',
  },
  issue: 'Issue charge',
  issuedOn: (date) => `Issued on ${date}`,
  loading: 'Loading billing',
  noMethod: 'No method',
  notIssued: 'Not issued',
  reissue: 'Issue second copy',
  select: {},
  title: 'Billing',
}

/** The billing form of a record in a `RecordGroup` with no count: an editable payment method select, a read-only due date and an issue date as `RecordGroupRow` rows, and a `Button` in the actions slot that issues the charge and then becomes the second copy command. It holds no state; every choice leaves through a callback. */
export function RecordGroupFinance1({
  catalog = defaultRecordGroupFinance1Catalog,
  labels: labelsProp,
  locale = 'en-US',
  onIssue,
  onMethodChange,
  record,
  timeZone,
  ...props
}: Readonly<RecordGroupFinance1Props>) {
  const labels = {
    ...defaultRecordGroupFinance1Labels,
    ...labelsProp,
    fields: {
      ...defaultRecordGroupFinance1Labels.fields,
      ...labelsProp?.fields,
    },
  }
  const issuedDate = parseIsoDate(record.issuedAt)
  const issued = issuedDate !== null

  return (
    <RecordGroup
      {...recordGroupShell(props, labels, 3, { count: false })}
      actions={
        <Button
          disabled={record.method === null}
          onClick={onIssue}
          size="sm"
          variant="secondary"
        >
          {issued ? labels.reissue : labels.issue}
        </Button>
      }
    >
      <RecordGroupRow label={labels.fields.method}>
        <SelectProperty
          ariaLabel={labels.fields.method}
          labels={{ ...labels.select, fallback: labels.noMethod }}
          onValueChange={onMethodChange}
          options={catalog.method}
          value={record.method}
          variant="plain"
        />
      </RecordGroupRow>
      <RecordGroupRow label={labels.fields.dueAt}>
        <DateProperty
          ariaLabel={labels.fields.dueAt}
          className={recordGroupWithoutValueIcon}
          labels={labels.date}
          locale={locale}
          readOnly
          timeZone={timeZone}
          value={record.dueAt}
          variant="plain"
        />
      </RecordGroupRow>
      <RecordGroupRow label={labels.fields.issuedAt}>
        <TextProperty
          ariaLabel={labels.fields.issuedAt}
          labels={{ fallback: labels.notIssued }}
          value={
            issuedDate
              ? labels.issuedOn(
                  formatDate(issuedDate, 'dateNumeric', { locale, timeZone }),
                )
              : null
          }
          variant="plain"
        />
      </RecordGroupRow>
    </RecordGroup>
  )
}
