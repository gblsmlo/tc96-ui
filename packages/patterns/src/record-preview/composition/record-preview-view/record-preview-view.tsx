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
import type {
  RecordPreviewViewLabels,
  RecordPreviewViewProps,
} from '../../core'
import type {
  RecordPreviewDefinition,
  RecordPreviewGroupIdOf,
  RecordPreviewTabIdOf,
  RecordPreviewValue,
} from '../../lib/record-preview-schema'
import { resolveRecordGroupIcon } from '../../../record-group/lib/view'
import { defaultRecordPreviewViewLabels } from '../../lib/view'
import { RecordPreview } from '../record-preview/record-preview'

/** A `RecordPreview` built from a schema made with `defineRecordPreview` and a value: `groups` stacks its sections in one column, `tabs` splits them into tabs. A `group` section renders a `RecordGroupView` (a `card` by default) with its slice of the value, and a `slot` section renders the node passed in `slots`. While `status` is `"loading"` every group keeps its labels and shows skeletons; a `null` value with `status` `"ready"` shows the not found state. */
export function RecordPreviewView<S extends RecordPreviewDefinition>(
  props: Readonly<RecordPreviewViewProps<S>>,
): ReactElement {
  const {
    className,
    defaultTab,
    description,
    finalFocus,
    footer,
    labels: labelsProp,
    moreActions,
    onExpand,
    onMoreAction,
    onOpenChange,
    onRetry,
    onTabChange,
    onValueChange,
    open,
    schema,
    status = 'ready',
    tab,
    title,
    value,
  } = props
  const labels: RecordPreviewViewLabels = {
    ...defaultRecordPreviewViewLabels,
    ...labelsProp,
    ...schema.labels,
  }
  const loading = status === 'loading'
  const shownStatus =
    status === 'loading'
      ? 'ready'
      : status === 'ready' && value === null
        ? 'not-found'
        : status
  const ready = shownStatus === 'ready' && !loading
  const record = (value ?? {}) as Readonly<
    Record<string, RecordPreviewSectionsShared['value'][string]>
  >

  const shared: RecordPreviewSectionsShared = {
    calendarLocale: props.calendarLocale,
    displayLabels: props.displayLabels,
    groupLabels: props.groupLabels,
    groups: props.groups as RecordPreviewSectionsShared['groups'],
    icons: props.icons,
    loading,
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

  return (
    <RecordPreview
      className={className}
      closeLabel={labels.close}
      description={description}
      expand={
        ready && onExpand
          ? { label: labels.expand, onClick: onExpand }
          : undefined
      }
      finalFocus={finalFocus}
      footer={ready ? footer : undefined}
      more={
        ready && moreActions && onMoreAction
          ? { actions: moreActions, label: labels.more, onAction: onMoreAction }
          : undefined
      }
      onOpenChange={onOpenChange}
      onRetry={onRetry}
      open={open}
      status={shownStatus}
      statusLabels={labels}
      title={title ?? labels.fallbackTitle}
    >
      {schema.display === 'groups' ? (
        <RecordPreviewSections {...shared} sections={schema.sections} />
      ) : (
        <Tabs
          className="gap-4"
          defaultValue={defaultTab ?? schema.tabs[0]?.id}
          onValueChange={(next) =>
            onTabChange?.(next as RecordPreviewTabIdOf<S>)
          }
          value={tab}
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
      )}
    </RecordPreview>
  )
}
