'use client'

import type { Icon } from '@phosphor-icons/react'
import { defaultDateTimeZone } from '@tc96/ui/helpers/date'
import type {
  DatePropertyLabels,
  PropertyOption,
  SelectPropertyLabels,
  TextPropertyLabels,
} from '@tc96/ui/patterns/properties/core'
import { DateProperty } from '@tc96/ui/patterns/properties/display/date/date-property'
import type { PersonPropertyOption } from '@tc96/ui/patterns/properties/display/person/person-option-content'
import { PersonProperty } from '@tc96/ui/patterns/properties/display/person/person-property'
import { SelectProperty } from '@tc96/ui/patterns/properties/display/select/select-property'
import { TextProperty } from '@tc96/ui/patterns/properties/display/text/text-property'
import { RecordGroup } from '@tc96/ui/patterns/records/group/composition/record-group/record-group'
import { RecordGroupRow } from '@tc96/ui/patterns/records/group/composition/record-group-row/record-group-row'
import { defaultRecordGroupBlockLabels } from '../../shared/labels'
import { recordGroupShell } from '../../shared/record-group-shell'
import type {
  RecordGroupBlockLabels,
  RecordGroupBlockProps,
} from '../../shared/types'

interface RecordGroupDetails1FieldBase {
  /** Phosphor icon shown as the leading of the row. */
  icon?: Icon
  /** Stable id of the field, reported by `onFieldChange`. */
  id: string
  /** Label of the row. */
  label: string
  /** Text shown when the value is empty. */
  placeholder?: string
  /** Shows the value without letting the user edit it. */
  readOnly?: boolean
}

export interface RecordGroupDetails1TextField
  extends RecordGroupDetails1FieldBase {
  /** Shows a copy button next to the value. */
  copyable?: boolean
  /** Selects the inline text property. */
  type: 'text'
  /** Current text, or null when empty. */
  value: string | null
}

export interface RecordGroupDetails1DateField
  extends RecordGroupDetails1FieldBase {
  /** Selects the date property. */
  type: 'date'
  /** Current ISO date, or null when empty. */
  value: string | null
}

export interface RecordGroupDetails1SelectField
  extends RecordGroupDetails1FieldBase {
  /** Options of the select. */
  options: readonly PropertyOption[]
  /** Selects the select property. */
  type: 'select'
  /** Value of the chosen option, or null. */
  value: string | null
}

export interface RecordGroupDetails1PersonField
  extends RecordGroupDetails1FieldBase {
  /** People the user can choose. */
  options: readonly PersonPropertyOption[]
  /** Selects the person property. */
  type: 'person'
  /** Value of the chosen person, or null. */
  value: string | null
}

export type RecordGroupDetails1Field =
  | RecordGroupDetails1DateField
  | RecordGroupDetails1PersonField
  | RecordGroupDetails1SelectField
  | RecordGroupDetails1TextField

export interface RecordGroupDetails1Labels extends RecordGroupBlockLabels {
  date: Partial<DatePropertyLabels>
  select: Partial<SelectPropertyLabels>
  text: Partial<TextPropertyLabels>
}

export interface RecordGroupDetails1Props extends RecordGroupBlockProps {
  /** Fields to list, each with its current value. */
  fields: readonly RecordGroupDetails1Field[]
  /** Overrides for the default English labels. */
  labels?: Partial<RecordGroupDetails1Labels>
  /** Locale of the date field. */
  locale?: string
  /** Called with the field id and the new value when a field changes. */
  onFieldChange: (id: string, value: string | null) => void
  /** Time zone of the date field; defaults to the viewer zone. */
  timeZone?: string
}

export const defaultRecordGroupDetails1Labels: RecordGroupDetails1Labels = {
  ...defaultRecordGroupBlockLabels,
  date: {},
  empty: 'No details yet',
  loading: 'Loading details',
  select: {},
  text: {},
  title: 'Details',
}

interface FieldControlProps {
  field: RecordGroupDetails1Field
  labels: RecordGroupDetails1Labels
  locale: string
  onFieldChange: (id: string, value: string | null) => void
  timeZone?: string
}

function FieldControl({
  field,
  labels,
  locale,
  onFieldChange,
  timeZone,
}: Readonly<FieldControlProps>) {
  const change = (value: string | null) => onFieldChange(field.id, value)

  switch (field.type) {
    case 'text':
      return (
        <TextProperty
          ariaLabel={field.label}
          copyable={field.copyable}
          editing="inline"
          labels={
            field.placeholder
              ? { ...labels.text, fallback: field.placeholder }
              : labels.text
          }
          onCommit={field.readOnly ? undefined : change}
          value={field.value}
          variant="plain"
        />
      )
    case 'date':
      return (
        <DateProperty
          ariaLabel={field.label}
          labels={
            field.placeholder
              ? { ...labels.date, fallback: field.placeholder }
              : labels.date
          }
          locale={locale}
          onValueChange={change}
          readOnly={field.readOnly}
          timeZone={timeZone}
          value={field.value}
          variant="plain"
        />
      )
    case 'select':
      return (
        <SelectProperty
          ariaLabel={field.label}
          labels={labels.select}
          onValueChange={change}
          options={field.options}
          placeholder={field.placeholder}
          readOnly={field.readOnly}
          value={field.value}
          variant="plain"
        />
      )
    case 'person':
      return (
        <PersonProperty
          ariaLabel={field.label}
          onValueChange={change}
          options={field.options}
          placeholder={field.placeholder}
          readOnly={field.readOnly}
          value={field.value}
          variant="plain"
        />
      )
  }
}

/** The secondary data of a record in a `RecordGroup` with no count: one `RecordGroupRow` per typed field, whose value is a text, date, select or person property edited in place. It holds no state; every change leaves through `onFieldChange`. */
export function RecordGroupDetails1({
  fields,
  labels: labelsProp,
  locale = 'en-US',
  onFieldChange,
  timeZone = defaultDateTimeZone,
  ...props
}: Readonly<RecordGroupDetails1Props>) {
  const labels = { ...defaultRecordGroupDetails1Labels, ...labelsProp }

  return (
    <RecordGroup
      {...recordGroupShell(props, labels, fields.length, { count: false })}
    >
      {fields.map((field) => {
        const FieldIcon = field.icon

        return (
          <RecordGroupRow
            key={field.id}
            label={field.label}
            leading={FieldIcon ? <FieldIcon aria-hidden="true" /> : undefined}
          >
            <FieldControl
              field={field}
              labels={labels}
              locale={locale}
              onFieldChange={onFieldChange}
              timeZone={timeZone}
            />
          </RecordGroupRow>
        )
      })}
    </RecordGroup>
  )
}
