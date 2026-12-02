'use client'

import { defaultPropertyLabels } from '@tc96/ui/patterns/properties/core'
import { DateProperty } from '@tc96/ui/patterns/properties/display/date/date-property'
import { PersonProperty } from '@tc96/ui/patterns/properties/display/person/person-property'
import { ScheduleProperty } from '@tc96/ui/patterns/properties/display/schedule/schedule-property'
import { SelectProperty } from '@tc96/ui/patterns/properties/display/select/select-property'
import { TagsProperty } from '@tc96/ui/patterns/properties/display/tags/tags-property'
import { RecordGroup } from '@tc96/ui/patterns/records/group/composition/record-group/record-group'
import { RecordGroupRow } from '@tc96/ui/patterns/records/group/composition/record-group-row/record-group-row'
import { RecordPreviewBody } from '@tc96/ui/patterns/records/preview/composition/record-preview-body/record-preview-body'
import { RecordPreviewFrame } from '@tc96/ui/patterns/records/preview/composition/record-preview-frame/record-preview-frame'
import { RecordPreviewRegister } from '@tc96/ui/patterns/records/preview/composition/record-preview-register/record-preview-register'
import { useMemo } from 'react'
import {
  noRepeat,
  recurrenceOptions,
  reminderOptions,
} from '../shared/schedule-options'
import { withoutValueIcon } from '../shared/without-value-icon'
import { defaultRecordPreview2Catalog } from './catalog'
import { resolveRecordPreview2Labels } from './labels'
import type { RecordPreview2Props } from './types'

/** A second layout of the task quick view, with the same props as `RecordPreview1`. It mounts `RecordPreviewFrame`, `RecordPreviewBody`, `RecordGroup` and `RecordPreviewRegister`, edits in place through `onRecordChange` and never fetches or saves. */
export function RecordPreview2({
  catalog = defaultRecordPreview2Catalog,
  className,
  finalFocus,
  labels: labelsProp,
  locale = 'en-US',
  onExpand,
  onOpenChange,
  onRecordChange,
  onRetry,
  open,
  people,
  record,
  status = 'ready',
  timeZone,
  today,
  visibilities,
}: Readonly<RecordPreview2Props>) {
  const labels = useMemo(
    () => resolveRecordPreview2Labels(labelsProp),
    [labelsProp],
  )
  const scheduleLabels = useMemo(
    () => ({ ...defaultPropertyLabels.schedule, ...labels.schedule }),
    [labels.schedule],
  )
  const recurrences = useMemo(
    () => recurrenceOptions(scheduleLabels),
    [scheduleLabels],
  )
  const reminders = useMemo(
    () => reminderOptions(scheduleLabels),
    [scheduleLabels],
  )

  return (
    <RecordPreviewFrame
      className={className}
      closeLabel={labels.close}
      description={record?.description ?? undefined}
      expand={onExpand && { label: labels.expand, onClick: onExpand }}
      fallbackTitle={labels.fallbackTitle}
      finalFocus={finalFocus}
      hasRecord={Boolean(record)}
      onOpenChange={onOpenChange}
      onRetry={onRetry}
      open={open}
      status={status}
      statusLabels={labels.status}
      title={record?.title}
    >
      {record ? (
        <RecordPreviewBody>
          <RecordGroup collapsible={false} title={labels.groups.properties}>
            <RecordGroupRow label={labels.fields.status}>
              <SelectProperty
                ariaLabel={labels.fields.status}
                labels={labels.select}
                onValueChange={(status) => onRecordChange({ status })}
                options={catalog.status}
                value={record.status}
                variant="plain"
              />
            </RecordGroupRow>
            <RecordGroupRow label={labels.fields.priority}>
              <SelectProperty
                ariaLabel={labels.fields.priority}
                labels={labels.select}
                onValueChange={(priority) => onRecordChange({ priority })}
                options={catalog.priority}
                value={record.priority}
                variant="plain"
              />
            </RecordGroupRow>
            <RecordGroupRow label={labels.fields.type}>
              <SelectProperty
                ariaLabel={labels.fields.type}
                labels={labels.select}
                onValueChange={(type) => onRecordChange({ type })}
                options={catalog.type}
                value={record.type}
                variant="plain"
              />
            </RecordGroupRow>
            <RecordGroupRow label={labels.fields.tags}>
              <TagsProperty
                ariaLabel={labels.fields.tags}
                labels={labels.tagPicker}
                onValueChange={(tags) => onRecordChange({ tags })}
                options={catalog.tags}
                placeholder={labels.tagsPlaceholder}
                value={record.tags}
                variant="plain"
              />
            </RecordGroupRow>
            <RecordGroupRow label={labels.fields.assignee}>
              <PersonProperty
                ariaLabel={labels.fields.assignee}
                onValueChange={(assignee) => onRecordChange({ assignee })}
                options={people}
                placeholder={labels.noAssignee}
                value={record.assignee}
                variant="plain"
              />
            </RecordGroupRow>
            {visibilities ? (
              <RecordGroupRow label={labels.fields.visibility}>
                <SelectProperty
                  ariaLabel={labels.fields.visibility}
                  labels={labels.select}
                  onValueChange={(visibility) => onRecordChange({ visibility })}
                  options={visibilities}
                  placeholder={labels.visibilityPlaceholder}
                  value={record.visibility ?? null}
                  variant="plain"
                />
              </RecordGroupRow>
            ) : null}
          </RecordGroup>
          <RecordGroup collapsible={false} title={labels.groups.schedule}>
            <RecordGroupRow label={labels.fields.schedule}>
              <ScheduleProperty
                ariaLabel={labels.fields.schedule}
                className={withoutValueIcon}
                labels={labels.schedule}
                locale={locale}
                onValueChange={(schedule) => onRecordChange({ schedule })}
                recurrenceEnabled={false}
                remindersEnabled={false}
                today={today}
                value={record.schedule}
                variant="plain"
              />
            </RecordGroupRow>
            <RecordGroupRow label={labels.fields.due}>
              <DateProperty
                allowClear={false}
                ariaLabel={labels.fields.due}
                className={withoutValueIcon}
                isOverdue={record.overdue}
                labels={labels.date}
                locale={locale}
                onValueChange={(due) => onRecordChange({ due })}
                value={record.due}
                variant="plain"
              />
            </RecordGroupRow>
            <RecordGroupRow label={labels.fields.repeat}>
              <SelectProperty
                ariaLabel={labels.fields.repeat}
                disabled={!record.schedule.from}
                labels={labels.select}
                onValueChange={(next) =>
                  onRecordChange({
                    schedule: {
                      ...record.schedule,
                      frequency: next === noRepeat ? null : next,
                    },
                  })
                }
                options={recurrences}
                value={record.schedule.frequency ?? noRepeat}
                variant="plain"
              />
            </RecordGroupRow>
            <RecordGroupRow label={labels.fields.reminders}>
              <TagsProperty
                ariaLabel={labels.fields.reminders}
                disabled={!record.schedule.from}
                display="count"
                labels={{ ...labels.tagPicker, count: labels.reminderCount }}
                onValueChange={(selected) =>
                  onRecordChange({
                    schedule: { ...record.schedule, reminders: selected },
                  })
                }
                options={reminders}
                value={record.schedule.reminders}
                variant="plain"
              />
            </RecordGroupRow>
          </RecordGroup>
          <RecordPreviewRegister
            author={{
              label: labels.fields.createdBy,
              options: people,
              placeholder: labels.noCreator,
              value: record.createdBy,
            }}
            collapsible={false}
            copyLabel={labels.copyId}
            createdAt={{
              label: labels.fields.createdAt,
              value: record.createdAt,
            }}
            id={{ label: labels.fields.id, value: record.id }}
            locale={locale}
            timeZone={timeZone}
            title={labels.groups.record}
            updatedAt={{
              label: labels.fields.updatedAt,
              value: record.updatedAt,
            }}
          />
        </RecordPreviewBody>
      ) : null}
    </RecordPreviewFrame>
  )
}
