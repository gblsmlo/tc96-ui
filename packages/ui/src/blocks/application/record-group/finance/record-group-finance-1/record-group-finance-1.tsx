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
  dueAt: string | null
  issuedAt: string | null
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
  catalog?: RecordGroupFinance1Catalog
  labels?: RecordGroupFinance1LabelsOverride
  locale?: string
  onIssue: () => void
  onMethodChange: (method: string | null) => void
  record: RecordGroupFinance1Record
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
