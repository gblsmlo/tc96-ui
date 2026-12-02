import { enVocabularyLabels } from '@tc96/ui/lib/vocabulary'

;('use client')

import { CalendarDotIcon } from '@phosphor-icons/react'
import { IconFrame } from '@tc96/ui/icon-frame'
import type { SelectPropertyLabels } from '@tc96/ui/patterns/properties/core'
import { SelectProperty } from '@tc96/ui/patterns/properties/display/select/select-property'
import { RecordGroup } from '@tc96/ui/patterns/records/group/composition/record-group/record-group'
import { RecordGroupLink } from '@tc96/ui/patterns/records/group/composition/record-group-link/record-group-link'
import { RecordGroupRow } from '@tc96/ui/patterns/records/group/composition/record-group-row/record-group-row'
import { defaultRecordGroupBlockLabels } from '../../shared/labels'
import { recordGroupShell } from '../../shared/record-group-shell'
import type {
  RecordGroupBlockLabels,
  RecordGroupBlockProps,
} from '../../shared/types'
import {
  defaultRecordGroupLead1Catalog,
  type RecordGroupLead1Catalog,
} from './catalog'

export type RecordGroupLead1Field = 'interest' | 'urgency'

export interface RecordGroupLead1Record {
  /** Value of the chosen interest, or null. */
  interest: string | null
  /** Value of the chosen urgency, or null. */
  urgency: string | null
}

export type RecordGroupLead1Changes = Partial<RecordGroupLead1Record>

export interface RecordGroupLead1Link {
  /** Destination of the link row. */
  href: string
  /** Text of the link row. */
  label: string
  /** Muted text shown at the end of the row. */
  meta?: string
}

export interface RecordGroupLead1Labels extends RecordGroupBlockLabels {
  fields: Record<RecordGroupLead1Field, string>
  noInterest: string
  noUrgency: string
  select: Partial<SelectPropertyLabels>
}

export type RecordGroupLead1LabelsOverride = Partial<
  Omit<RecordGroupLead1Labels, 'fields'>
> & { fields?: Partial<RecordGroupLead1Labels['fields']> }

export interface RecordGroupLead1Props extends RecordGroupBlockProps {
  /** Interest and urgency options; built with `createRecordGroupLead1Catalog`. */
  catalog?: RecordGroupLead1Catalog
  /** Overrides for the default English labels; `fields` merges per key. */
  labels?: RecordGroupLead1LabelsOverride
  /** Record the stage produced; the row is hidden when omitted. */
  link?: RecordGroupLead1Link
  /** Called with the part of the record that changed. */
  onRecordChange: (changes: RecordGroupLead1Changes) => void
  /** Current interest and urgency. */
  record: RecordGroupLead1Record
}

export const defaultRecordGroupLead1Labels: RecordGroupLead1Labels = {
  ...defaultRecordGroupBlockLabels,
  empty: 'No stage data yet',
  fields: {
    interest: 'Interest',
    urgency: 'Urgency',
  },
  loading: 'Loading stage',
  noInterest: 'No interest',
  noUrgency: 'No urgency',
  select: {},
  title: enVocabularyLabels.property.stage,
}

/** The work of the current lead stage in a `RecordGroup` with no count: interest and urgency as editable select properties in `RecordGroupRow` rows, then a `RecordGroupLink` to the record the stage produced. It holds no state; edits leave through `onRecordChange`. */
export function RecordGroupLead1({
  catalog = defaultRecordGroupLead1Catalog,
  labels: labelsProp,
  link,
  onRecordChange,
  record,
  ...props
}: Readonly<RecordGroupLead1Props>) {
  const labels = {
    ...defaultRecordGroupLead1Labels,
    ...labelsProp,
    fields: {
      ...defaultRecordGroupLead1Labels.fields,
      ...labelsProp?.fields,
    },
  }

  return (
    <RecordGroup {...recordGroupShell(props, labels, 2, { count: false })}>
      <RecordGroupRow label={labels.fields.interest}>
        <SelectProperty
          ariaLabel={labels.fields.interest}
          labels={{ ...labels.select, fallback: labels.noInterest }}
          onValueChange={(interest) => onRecordChange({ interest })}
          options={catalog.interest}
          value={record.interest}
          variant="plain"
        />
      </RecordGroupRow>
      <RecordGroupRow label={labels.fields.urgency}>
        <SelectProperty
          ariaLabel={labels.fields.urgency}
          labels={{ ...labels.select, fallback: labels.noUrgency }}
          onValueChange={(urgency) => onRecordChange({ urgency })}
          options={catalog.urgency}
          value={record.urgency}
          variant="plain"
        />
      </RecordGroupRow>
      {link ? (
        <RecordGroupLink
          href={link.href}
          leading={
            <IconFrame shape="rounded" size="xs">
              <CalendarDotIcon aria-hidden="true" />
            </IconFrame>
          }
          meta={link.meta}
        >
          {link.label}
        </RecordGroupLink>
      ) : null}
    </RecordGroup>
  )
}
