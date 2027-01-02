import type { PropertyIcon } from '@tc96/patterns/properties/core'
import { RecordGroupView } from '@tc96/patterns/records/record-group/composition/record-group-view/record-group-view'
import { defineRecordGroup } from '@tc96/patterns/records/record-group/core'
import { useMemo } from 'react'
import type { RecordSingleAttentionItem, RecordSingleLabels } from './types'

interface RecordSingleAttentionProps {
  actionsLabel?: string
  icons: Readonly<Record<string, PropertyIcon>>
  items: readonly RecordSingleAttentionItem[]
  labels: RecordSingleLabels
  onAction?: (id: string, action: string) => void
  onSelect?: (id: string) => void
}

const actionKey = (item: string, action: string) => `${item}/${action}`

const attentionSchema = (
  title: string,
  itemActions: string | undefined,
  items: readonly RecordSingleAttentionItem[],
) =>
  defineRecordGroup({
    actions: items.flatMap(({ actions = [], id }) =>
      actions.map((action) => ({ ...action, id: actionKey(id, action.id) })),
    ),
    display: 'list',
    iconVariant: 'plain',
    ...(itemActions ? { labels: { itemActions } } : {}),
    title,
  })

/** What waits for the user in a record: one row each, which leads to it, with what is recommended at its end. The rows bring their own actions, so the schema of the group is built from them. Without items it renders nothing. */
export function RecordSingleAttention({
  actionsLabel,
  icons,
  items,
  labels,
  onAction,
  onSelect,
}: Readonly<RecordSingleAttentionProps>) {
  const schema = useMemo(
    () => attentionSchema(labels.attention, actionsLabel, items),
    [actionsLabel, items, labels.attention],
  )
  if (items.length === 0) return null
  const pending = items.filter(({ tone }) => tone).length

  return (
    <RecordGroupView
      chevron="start"
      count={pending > 0 && labels.attentionCount(pending)}
      icons={icons}
      onItemAction={
        onAction &&
        ((item, key) => onAction(item, key.slice(actionKey(item, '').length)))
      }
      onItemOpen={onSelect}
      schema={schema}
      value={items.map(({ actions = [], icon, id, meta, title }) => ({
        actions: actions.map((action) => actionKey(id, action.id)),
        icon,
        id,
        text: meta,
        title,
      }))}
    />
  )
}
