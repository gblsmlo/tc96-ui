'use client'

import { DateProperty } from '@tc96/ui/patterns/properties/display/date/date-property'
import { PersonProperty } from '@tc96/ui/patterns/properties/display/person/person-property'
import { SelectProperty } from '@tc96/ui/patterns/properties/display/select/select-property'
import { TagsProperty } from '@tc96/ui/patterns/properties/display/tags/tags-property'
import { TextProperty } from '@tc96/ui/patterns/properties/display/text/text-property'
import { RecordGroup } from '@tc96/ui/patterns/records/group/composition/record-group/record-group'
import { RecordGroupRow } from '@tc96/ui/patterns/records/group/composition/record-group-row/record-group-row'
import { RecordPreviewBody } from '@tc96/ui/patterns/records/preview/composition/record-preview-body/record-preview-body'
import { RecordPreviewFrame } from '@tc96/ui/patterns/records/preview/composition/record-preview-frame/record-preview-frame'
import { useMemo } from 'react'
import { createFieldLock } from '../shared/locked-fields'
import { ReadOnlyTextRow } from '../shared/read-only-text-row'
import { useRecordPreviewTimestamp } from '../shared/use-record-preview-timestamp'
import { withoutValueIcon } from '../shared/without-value-icon'
import { resolveRecordPreview7Labels } from './labels'
import type { RecordPreview7Field, RecordPreview7Props } from './types'

/** The quick view of a legal matter, consistent with `RecordPreview4`: Propriedades (number, phase, contract, owner, tags) and a collapsed Registros group, every property in its `plain` variant. It mounts `RecordPreviewFrame`, `RecordPreviewBody` and `RecordGroup`, locks rows through `readOnly` and `readOnlyFields`, and never fetches or saves. */
export function RecordPreview7({
  className,
  contracts,
  finalFocus,
  labels: labelsProp,
  locale = 'en-US',
  onExpand,
  onOpenChange,
  onRecordChange,
  onRetry,
  open,
  people,
  phases,
  readOnly = false,
  readOnlyFields,
  record,
  status = 'ready',
  tags,
  timeZone,
}: Readonly<RecordPreview7Props>) {
  const labels = useMemo(
    () => resolveRecordPreview7Labels(labelsProp),
    [labelsProp],
  )
  const locked = createFieldLock<RecordPreview7Field>(readOnly, readOnlyFields)

  const formatTimestamp = useRecordPreviewTimestamp(locale, timeZone)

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
          <RecordGroup title={labels.groups.properties}>
            <ReadOnlyTextRow
              fallback={labels.noNumber}
              label={labels.fields.number}
              value={record.number}
            />
            <RecordGroupRow label={labels.fields.phase}>
              <SelectProperty
                ariaLabel={labels.fields.phase}
                readOnly={locked('phase')}
                labels={labels.select}
                onValueChange={(phaseId) => onRecordChange({ phaseId })}
                options={phases}
                placeholder={labels.noPhase}
                value={record.phaseId}
                variant="plain"
              />
            </RecordGroupRow>
            <RecordGroupRow label={labels.fields.contract}>
              <SelectProperty
                allowEmpty
                ariaLabel={labels.fields.contract}
                readOnly={locked('contract')}
                labels={labels.select}
                onValueChange={(contractId) => onRecordChange({ contractId })}
                options={contracts}
                placeholder={labels.noContract}
                value={record.contractId ?? null}
                variant="plain"
              />
            </RecordGroupRow>
            <RecordGroupRow label={labels.fields.responsible}>
              <PersonProperty
                ariaLabel={labels.fields.responsible}
                readOnly={locked('responsible')}
                onValueChange={(ownerId) => {
                  if (ownerId) onRecordChange({ ownerId })
                }}
                options={people}
                placeholder={labels.noResponsible}
                value={record.ownerId}
                variant="plain"
              />
            </RecordGroupRow>
            <RecordGroupRow label={labels.fields.tags}>
              <TagsProperty
                ariaLabel={labels.fields.tags}
                readOnly={locked('tags')}
                labels={labels.tagPicker}
                onValueChange={(tagIds) => onRecordChange({ tagIds })}
                options={tags}
                placeholder={labels.tagsPlaceholder}
                value={record.tagIds}
                variant="plain"
              />
            </RecordGroupRow>
          </RecordGroup>
          <RecordGroup defaultOpen={false} title={labels.groups.record}>
            <RecordGroupRow label={labels.fields.id}>
              <TextProperty
                ariaLabel={labels.fields.id}
                copyable
                labels={{ copy: labels.copyId }}
                value={record.id}
                variant="plain"
              />
            </RecordGroupRow>
            {record.createdAt ? (
              <RecordGroupRow label={labels.fields.createdAt}>
                <DateProperty
                  ariaLabel={labels.fields.createdAt}
                  className={withoutValueIcon}
                  displayLabel={formatTimestamp(record.createdAt)}
                  locale={locale}
                  readOnly
                  value={record.createdAt}
                  variant="plain"
                />
              </RecordGroupRow>
            ) : null}
            {record.updatedAt ? (
              <RecordGroupRow label={labels.fields.updatedAt}>
                <DateProperty
                  ariaLabel={labels.fields.updatedAt}
                  className={withoutValueIcon}
                  displayLabel={formatTimestamp(record.updatedAt)}
                  locale={locale}
                  readOnly
                  value={record.updatedAt}
                  variant="plain"
                />
              </RecordGroupRow>
            ) : null}
          </RecordGroup>
        </RecordPreviewBody>
      ) : null}
    </RecordPreviewFrame>
  )
}
