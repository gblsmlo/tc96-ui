'use client'

import { ClockCounterClockwiseIcon } from '@phosphor-icons/react'
import { IconFrame } from '@tc96/ui/icon-frame'
import type { SelectPropertyLabels } from '@tc96/ui/patterns/properties/core'
import { SelectProperty } from '@tc96/ui/patterns/properties/display/select/select-property'
import { RecordGroup } from '@tc96/ui/patterns/records/group/composition/record-group/record-group'
import { RecordGroupLink } from '@tc96/ui/patterns/records/group/composition/record-group-link/record-group-link'
import { RecordGroupRow } from '@tc96/ui/patterns/records/group/composition/record-group-row/record-group-row'
import { RecordPreview } from '@tc96/ui/patterns/records/preview/composition/record-preview/record-preview'
import { useState } from 'react'
import { defaultRecordGroupBlockLabels } from '../../shared/labels'
import { recordGroupShell } from '../../shared/record-group-shell'
import { RecordGroupStatusMeta } from '../../shared/record-group-status-meta'
import type {
  RecordGroupBlockLabels,
  RecordGroupBlockProps,
} from '../../shared/types'
import {
  defaultRecordGroupDocuments2Catalog,
  type RecordGroupDocuments2Catalog,
  type RecordGroupDocuments2Status,
} from './catalog'

export type RecordGroupDocuments2Field =
  | 'expectedTarget'
  | 'primaryObjective'
  | 'secondaryObjective'

export type RecordGroupDocuments2Values = Record<
  RecordGroupDocuments2Field,
  string | null
>

export interface RecordGroupDocuments2Version {
  /** Version number, shown in the row and reported when it opens. */
  number: number
  /** Prepared save date text. */
  savedAt: string
  /** Draft or published; the catalog gives its label and tone. */
  status: RecordGroupDocuments2Status
  /** Selected option of each preview field, or null. */
  values: RecordGroupDocuments2Values
}

export interface RecordGroupDocuments2Labels extends RecordGroupBlockLabels {
  close: string
  draftSaved: (savedAt: string) => string
  emptyFields: Record<RecordGroupDocuments2Field, string>
  fieldOfVersion: (field: string, number: number) => string
  fields: Record<RecordGroupDocuments2Field, string>
  publishedOn: (savedAt: string) => string
  select: Partial<SelectPropertyLabels>
  version: (number: number) => string
}

export type RecordGroupDocuments2LabelsOverride = Partial<
  Omit<RecordGroupDocuments2Labels, 'emptyFields' | 'fields'>
> & {
  emptyFields?: Partial<RecordGroupDocuments2Labels['emptyFields']>
  fields?: Partial<RecordGroupDocuments2Labels['fields']>
}

export interface RecordGroupDocuments2Props extends RecordGroupBlockProps {
  /** Options of the preview fields and the status vocabulary; built with `createRecordGroupDocuments2Catalog`. */
  catalog?: RecordGroupDocuments2Catalog
  /** Element that receives focus when the preview closes. */
  finalFocus?: () => HTMLElement | null
  /** Overrides for the default English labels; `fields` and `emptyFields` merge per key. */
  labels?: RecordGroupDocuments2LabelsOverride
  /** Called with the version number when a row opens its preview, and with null when it closes. */
  onOpenVersionChange: (number: number | null) => void
  /** Number of the version whose preview is open, or null. */
  openVersion: number | null
  /** Versions to list, already filtered and sorted. */
  versions: readonly RecordGroupDocuments2Version[]
}

export const defaultRecordGroupDocuments2Labels: RecordGroupDocuments2Labels = {
  ...defaultRecordGroupBlockLabels,
  close: 'Close',
  draftSaved: (savedAt) => `Draft saved on ${savedAt}`,
  empty: 'No versions yet',
  emptyFields: {
    expectedTarget: 'No expected target',
    primaryObjective: 'No objective 1',
    secondaryObjective: 'No objective 2',
  },
  fieldOfVersion: (field, number) => `${field} of version ${number}`,
  fields: {
    expectedTarget: 'Expected target',
    primaryObjective: 'Objective 1',
    secondaryObjective: 'Objective 2',
  },
  loading: 'Loading versions',
  publishedOn: (savedAt) => `Published on ${savedAt}`,
  select: {},
  title: 'Versions',
  version: (number) => `Version ${number}`,
}

const fields = [
  { catalogKey: 'objective', key: 'primaryObjective' },
  { catalogKey: 'objective', key: 'secondaryObjective' },
  { catalogKey: 'target', key: 'expectedTarget' },
] as const

/** The version history of a record: a `RecordGroup` with one `RecordGroupLink` button per version and the status in a badge. The open version shows in a read-only `RecordPreview` whose rows are `RecordGroupRow` with select properties. It never creates versions and filters nothing. */
export function RecordGroupDocuments2({
  catalog = defaultRecordGroupDocuments2Catalog,
  finalFocus,
  labels: labelsProp,
  onOpenVersionChange,
  openVersion,
  versions,
  ...props
}: Readonly<RecordGroupDocuments2Props>) {
  const labels = {
    ...defaultRecordGroupDocuments2Labels,
    ...labelsProp,
    emptyFields: {
      ...defaultRecordGroupDocuments2Labels.emptyFields,
      ...labelsProp?.emptyFields,
    },
    fields: {
      ...defaultRecordGroupDocuments2Labels.fields,
      ...labelsProp?.fields,
    },
  }
  const [shownVersion, setShownVersion] = useState(openVersion)

  if (openVersion !== null && openVersion !== shownVersion) {
    setShownVersion(openVersion)
  }

  const previewed = versions.find((version) => version.number === shownVersion)

  return (
    <>
      <RecordGroup {...recordGroupShell(props, labels, versions.length)}>
        {versions.map((version) => {
          const status = catalog.status[version.status]

          return (
            <RecordGroupLink
              key={version.number}
              leading={
                <IconFrame shape="rounded" size="xs">
                  <ClockCounterClockwiseIcon aria-hidden="true" />
                </IconFrame>
              }
              meta={
                <RecordGroupStatusMeta status={status}>
                  {version.savedAt}
                </RecordGroupStatusMeta>
              }
              onClick={() => onOpenVersionChange(version.number)}
              render={<button type="button" />}
            >
              {labels.version(version.number)}
            </RecordGroupLink>
          )
        })}
      </RecordGroup>
      {previewed ? (
        <RecordPreview
          closeLabel={labels.close}
          description={
            previewed.status === 'draft'
              ? labels.draftSaved(previewed.savedAt)
              : labels.publishedOn(previewed.savedAt)
          }
          finalFocus={finalFocus}
          onOpenChange={(open) => {
            if (!open) onOpenVersionChange(null)
          }}
          open={openVersion !== null}
          title={labels.version(previewed.number)}
        >
          {fields.map(({ catalogKey, key }) => (
            <RecordGroupRow key={key} label={labels.fields[key]}>
              <SelectProperty
                ariaLabel={labels.fieldOfVersion(
                  labels.fields[key],
                  previewed.number,
                )}
                labels={{ ...labels.select, fallback: labels.emptyFields[key] }}
                options={catalog[catalogKey]}
                readOnly
                value={previewed.values[key]}
                variant="plain"
              />
            </RecordGroupRow>
          ))}
        </RecordPreview>
      ) : null}
    </>
  )
}
