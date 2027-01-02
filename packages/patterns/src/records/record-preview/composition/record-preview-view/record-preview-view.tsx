'use client'

import type { ReactElement } from 'react'
import type {
  RecordPreviewViewLabels,
  RecordPreviewViewProps,
} from '../../core'
import type { RecordPreviewDefinition } from '../../lib/record-preview-schema'
import { defaultRecordPreviewViewLabels } from '../../lib/view'
import { RecordPreview } from '../record-preview/record-preview'
import { RecordPreviewContent } from '../record-preview-content/record-preview-content'
import { usePatternTexts } from '../../../../locale/use-pattern-texts'

/** A `RecordPreview` built from a schema made with `defineRecordPreview` and a value: `groups` stacks its sections in one column, `tabs` splits them into tabs. A `group` section renders a `RecordGroupView` (a `card` by default) with its slice of the value, and a `slot` section renders the node passed in `slots`. While `status` is `"loading"` every group keeps its labels and shows skeletons; a `null` value with `status` `"ready"` shows the not found state. */
export function RecordPreviewView<S extends RecordPreviewDefinition>(
  props: Readonly<RecordPreviewViewProps<S>>,
): ReactElement {
  const texts = usePatternTexts('recordPreview', defaultRecordPreviewViewLabels)
  const {
    className,
    description,
    finalFocus,
    footer,
    labels: labelsProp,
    moreActions,
    onExpand,
    onMoreAction,
    onOpenChange,
    onRetry,
    open,
    schema,
    status = 'ready',
    title,
    value,
  } = props
  const labels: RecordPreviewViewLabels = {
    ...texts,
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
      <RecordPreviewContent
        calendarLocale={props.calendarLocale}
        defaultTab={props.defaultTab}
        displayLabels={props.displayLabels}
        groupLabels={props.groupLabels}
        groups={props.groups}
        icons={props.icons}
        labels={labelsProp}
        locale={props.locale}
        onTabChange={props.onTabChange}
        onValueChange={props.onValueChange}
        schema={schema}
        slots={props.slots}
        status={status}
        tab={props.tab}
        timeZone={props.timeZone}
        value={value}
        variant={props.variant}
      />
    </RecordPreview>
  )
}
