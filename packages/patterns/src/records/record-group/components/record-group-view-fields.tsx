'use client'

import { formatDate, parseIsoDate } from '@tc96/core/helpers/date'
import {
  type RecordPropertyRawValue,
  RecordPropertyValue,
} from '../../../properties/composition/record-property-value/record-property-value'
import { DateProperty } from '../../../properties/display/date/date-property'
import { TextProperty } from '../../../properties/display/text/text-property'
import type { RecordProperty } from '../../../properties/lib/record-properties-schema'
import type { ReactNode } from 'react'
import { RecordGroupRow } from '../composition/record-group-row/record-group-row'
import type { RecordGroupViewProps } from '../core'
import type {
  RecordGroupBadgeValue,
  RecordGroupField,
  RecordGroupFieldsDefinition,
  RecordGroupRawFieldValue,
  RecordGroupScheduleValue,
} from '../lib/record-group-schema'
import { isShown } from '../lib/is-shown'
import { StatusBadge } from '../../../status-badge/components/status-badge'
import { recordGroupIconElement } from './record-group-icon-element'
import { RecordGroupLongText } from './record-group-long-text'
import { RecordGroupMutedText } from './record-group-muted-text'
import { RecordGroupTimeSlot } from './record-group-time-slot'
import { useLocaleTag } from '@tc96/primitives/lib/locale'

type Icons = RecordGroupViewProps['icons']

function BadgeAndText({
  label,
  status,
  text,
}: Readonly<RecordGroupBadgeValue>) {
  return (
    <span className="flex min-w-0 items-center gap-2">
      <StatusBadge status={status}>{label}</StatusBadge>
      {text ? <RecordGroupMutedText text={text} /> : null}
    </span>
  )
}

interface FieldsProps {
  icons: Icons
  loading: boolean
  props: RecordGroupViewProps
  schema: RecordGroupFieldsDefinition
  value: Readonly<Record<string, RecordGroupRawFieldValue | undefined>>
}

function FieldValue({
  field,
  icons,
  props,
  value,
  onChange,
}: Readonly<{
  field: Exclude<RecordGroupField, { kind: 'slot' }>
  icons: Icons
  props: RecordGroupViewProps
  value: RecordGroupRawFieldValue | undefined
  onChange?: (next: RecordGroupRawFieldValue) => void
}>) {
  const locale = useLocaleTag(props.locale)
  if (field.kind === 'badge') {
    const badge = value as RecordGroupBadgeValue | null | undefined
    return badge ? <BadgeAndText {...badge} /> : null
  }

  if (field.kind === 'date') {
    return (
      <DateProperty
        allowClear={field.allowClear}
        ariaLabel={field.label}
        calendarLocale={props.calendarLocale}
        labels={{
          ...props.displayLabels?.date,
          ...(field.placeholder ? { fallback: field.placeholder } : {}),
        }}
        locale={props.locale}
        onValueChange={onChange}
        readOnly={!onChange}
        timeZone={props.timeZone}
        value={typeof value === 'string' ? value : null}
        variant="plain"
      />
    )
  }

  if (field.kind === 'dateTime') {
    const instant = parseIsoDate(typeof value === 'string' ? value : null)
    return (
      <TextProperty
        ariaLabel={field.label}
        labels={{
          ...props.displayLabels?.text,
          ...(field.placeholder ? { fallback: field.placeholder } : {}),
        }}
        value={
          instant
            ? formatDate(instant, 'dateTimeNumeric', {
                locale,
                timeZone: props.timeZone,
              })
            : null
        }
        variant="plain"
      />
    )
  }

  if (field.kind === 'schedule') {
    return (
      <RecordGroupTimeSlot
        ariaLabel={field.label}
        calendarLocale={props.calendarLocale}
        labels={props.displayLabels?.schedule}
        locale={props.locale}
        onValueChange={onChange}
        value={(value ?? null) as RecordGroupScheduleValue | null}
      />
    )
  }

  const countLabel = field.kind === 'tags' ? field.countLabel : undefined
  const labels = countLabel
    ? {
        ...props.displayLabels,
        tags: {
          ...props.displayLabels?.tags,
          count: (count: number) =>
            (count === 1 ? countLabel.one : countLabel.other).replace(
              '{count}',
              String(count),
            ),
        },
      }
    : props.displayLabels

  return (
    <RecordPropertyValue
      icons={icons}
      labels={labels}
      locale={props.locale}
      onValueChange={
        onChange as ((value: RecordPropertyRawValue) => void) | undefined
      }
      options={
        (props.options as Readonly<Record<string, never>> | undefined)?.[
          field.id
        ]
      }
      property={field as RecordProperty}
      timeZone={props.timeZone}
      value={(value ?? null) as RecordPropertyRawValue}
      variant="plain"
    />
  )
}

export function RecordGroupViewFields({
  icons,
  loading,
  props,
  schema,
  value,
}: FieldsProps) {
  const slots = props.slots as Readonly<Record<string, ReactNode>> | undefined
  const fields = schema.fields.filter((field) =>
    field.kind === 'slot'
      ? isShown(slots?.[field.id])
      : loading || value[field.id] !== undefined,
  )
  const change = props.onValueChange as
    ((next: unknown, details: { id: string }) => void) | undefined

  return fields.map((field) => {
    const leading = recordGroupIconElement(field.icon, icons)
    if (field.kind === 'slot') {
      const content = slots?.[field.id]
      return field.label ? (
        <RecordGroupRow
          align={schema.align}
          key={field.id}
          label={field.label}
          leading={leading}
        >
          {content}
        </RecordGroupRow>
      ) : (
        <div data-slot="record-group-slot" key={field.id}>
          {content}
        </div>
      )
    }
    if (field.kind === 'text' && field.multiline) {
      const text = value[field.id]
      return (
        <RecordGroupLongText
          key={field.id}
          label={field.label}
          leading={leading}
          placeholder={field.placeholder}
          text={typeof text === 'string' ? text : null}
        />
      )
    }

    return (
      <RecordGroupRow
        align={schema.align}
        key={field.id}
        label={field.label}
        leading={leading}
      >
        <FieldValue
          field={field}
          icons={icons}
          onChange={
            change && !field.readOnly
              ? (next) =>
                  change({ ...value, [field.id]: next }, { id: field.id })
              : undefined
          }
          props={props}
          value={value[field.id]}
        />
      </RecordGroupRow>
    )
  })
}
