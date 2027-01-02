'use client'

import {
  SegmentedControl,
  SegmentedControlItem,
} from '@tc96/primitives/segmented-control'
import { Tabs, TabsPanel, TabsPrimitive } from '@tc96/primitives/tabs'
import type { ReactElement } from 'react'
import {
  RecordPreviewSections,
  type RecordPreviewSectionsShared,
} from '../../components/record-preview-sections'
import { RecordPreviewStatusBody } from '../../components/record-preview-status-body'
import type {
  RecordPreviewContentProps,
  RecordPreviewViewLabels,
} from '../../core'
import type {
  RecordPreviewDefinition,
  RecordPreviewGroupIdOf,
  RecordPreviewTabIdOf,
  RecordPreviewValue,
} from '../../lib/record-preview-schema'
import { resolveRecordGroupIcon } from '../../../record-group/lib/view'
import { defaultRecordPreviewViewLabels } from '../../lib/view'
import { usePatternTexts } from '../../../../locale/use-pattern-texts'

/** The body of a record preview without the sheet, for a panel that stays on the page: the groups or the tabs of a schema made with `defineRecordPreview` and a value. The surface around it has the title and the actions. While `status` is `"loading"` every group keeps its labels and shows skeletons; `"error"`, `"not-found"` and a `null` value replace the content with that state. */
export function RecordPreviewContent<S extends RecordPreviewDefinition>(
  props: Readonly<RecordPreviewContentProps<S>>,
): ReactElement {
  const texts = usePatternTexts('recordPreview', defaultRecordPreviewViewLabels)
  const { onRetry, onTabChange, onValueChange, schema, value } = props
  const { status = 'ready' } = props
  const labels: RecordPreviewViewLabels = {
    ...texts,
    ...props.labels,
    ...schema.labels,
  }
  if (
    status === 'error' ||
    status === 'not-found' ||
    (status === 'ready' && value === null)
  )
    return (
      <RecordPreviewStatusBody
        labels={labels}
        onRetry={onRetry}
        status={status === 'error' ? 'error' : 'not-found'}
      />
    )

  const record = (value ?? {}) as Readonly<
    Record<string, RecordPreviewSectionsShared['value'][string]>
  >

  const shared: RecordPreviewSectionsShared = {
    calendarLocale: props.calendarLocale,
    displayLabels: props.displayLabels,
    groupLabels: props.groupLabels,
    groups: props.groups as RecordPreviewSectionsShared['groups'],
    icons: props.icons,
    loading: status === 'loading',
    locale: props.locale,
    onGroupChange: onValueChange
      ? (group, next, field) =>
          onValueChange({ ...record, [group]: next } as RecordPreviewValue<S>, {
            field,
            group: group as RecordPreviewGroupIdOf<S>,
          })
      : undefined,
    slots: props.slots as RecordPreviewSectionsShared['slots'],
    timeZone: props.timeZone,
    value: record,
    variant: props.variant ?? 'card',
  }

  if (schema.display === 'groups')
    return <RecordPreviewSections {...shared} sections={schema.sections} />

  return (
    <Tabs
      className="gap-4"
      defaultValue={props.defaultTab ?? schema.tabs[0]?.id}
      onValueChange={(next) => onTabChange?.(next as RecordPreviewTabIdOf<S>)}
      value={props.tab}
    >
      <TabsPrimitive.List
        aria-label={labels.tabs}
        render={<SegmentedControl className="w-full" />}
      >
        {schema.tabs.map((entry) => {
          const Icon = resolveRecordGroupIcon(entry.icon, props.icons)
          return (
            <TabsPrimitive.Tab
              key={entry.id}
              render={(tabProps, state) => (
                <SegmentedControlItem
                  {...tabProps}
                  className="flex-1 text-foreground"
                  data-checked={state.active ? '' : undefined}
                />
              )}
              value={entry.id}
            >
              {Icon ? <Icon aria-hidden /> : null}
              {entry.label}
            </TabsPrimitive.Tab>
          )
        })}
      </TabsPrimitive.List>
      {schema.tabs.map((entry) => (
        <TabsPanel key={entry.id} value={entry.id}>
          <RecordPreviewSections {...shared} sections={entry.sections} />
        </TabsPanel>
      ))}
    </Tabs>
  )
}
