'use client'

import type { ReactElement, ReactNode } from 'react'
import type { PropertyIcon } from '../../../properties/shared/property-catalog'
import { RecordGroupView } from '../../record-group/composition/record-group-view/record-group-view'
import type {
  RecordGroupDisplayLabels,
  RecordGroupVariant,
  RecordGroupViewLabels,
  RecordGroupViewProps,
} from '../../record-group/core'
import type { RecordGroupIconName } from '../../record-group/lib/record-group-schema'
import { RecordPreviewBody } from '../composition/record-preview-body/record-preview-body'
import type { RecordPreviewGroupProps } from '../core'
import type { RecordPreviewSection } from '../lib/record-preview-schema'

type GroupValue = RecordGroupViewProps['value']

export interface RecordPreviewSectionsShared {
  calendarLocale?: RecordGroupViewProps['calendarLocale']
  displayLabels?: RecordGroupDisplayLabels
  groupLabels?: Partial<RecordGroupViewLabels>
  groups?: Readonly<Partial<Record<string, RecordPreviewGroupProps>>>
  icons?: Readonly<Record<RecordGroupIconName, PropertyIcon>>
  loading: boolean
  locale?: string
  onGroupChange?: (group: string, next: GroupValue, field: string) => void
  slots?: Readonly<Partial<Record<string, ReactNode>>>
  timeZone?: string
  value: Readonly<Record<string, GroupValue>>
  variant: RecordGroupVariant
}

export function RecordPreviewSections({
  sections,
  ...shared
}: Readonly<
  RecordPreviewSectionsShared & { sections: readonly RecordPreviewSection[] }
>): ReactElement {
  const { loading, onGroupChange, slots, value } = shared

  return (
    <RecordPreviewBody>
      {sections.map((section) => {
        if (section.kind === 'slot') {
          const content = slots?.[section.id]
          if (loading && !section.keepWhileLoading) return null
          if (content === undefined || content === null) return null
          return (
            <div
              data-section={section.id}
              data-slot="record-preview-slot"
              key={section.id}
            >
              {content}
            </div>
          )
        }

        return (
          <RecordGroupView
            {...shared.groups?.[section.id]}
            calendarLocale={shared.calendarLocale}
            collapsible={section.collapsible}
            defaultOpen={section.defaultOpen}
            displayLabels={shared.displayLabels}
            icons={shared.icons}
            key={section.id}
            labels={shared.groupLabels}
            loading={loading}
            locale={shared.locale}
            onValueChange={
              onGroupChange
                ? (next, { id }) => onGroupChange(section.id, next, id)
                : undefined
            }
            schema={section.group}
            timeZone={shared.timeZone}
            value={value[section.id]}
            variant={shared.variant}
          />
        )
      })}
    </RecordPreviewBody>
  )
}
