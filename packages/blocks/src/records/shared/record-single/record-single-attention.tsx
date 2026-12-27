import { DotsThreeIcon } from '@phosphor-icons/react'
import type { PropertyIcon } from '@tc96/patterns/properties/core'
import { RecordGroup } from '@tc96/patterns/record-group/composition/record-group/record-group'
import { RecordGroupActionMenu } from '@tc96/patterns/record-group/composition/record-group-action-menu/record-group-action-menu'
import { RecordGroupItem } from '@tc96/patterns/record-group/composition/record-group-item/record-group-item'
import type { RecordSingleAttentionItem, RecordSingleLabels } from './types'

const toneClassName = {
  danger: 'text-destructive-foreground',
  warning: 'text-warning-foreground',
}

interface RecordSingleAttentionProps {
  actionsLabel: string
  icons: Readonly<Record<string, PropertyIcon>>
  items: readonly RecordSingleAttentionItem[]
  labels: RecordSingleLabels
  onAction?: (id: string, action: string) => void
  onSelect?: (id: string) => void
}

/** What waits for the user in a record: one row each, which leads to it, with what is recommended in a menu at its end. Without items it renders nothing. */
export function RecordSingleAttention({
  actionsLabel,
  icons,
  items,
  labels,
  onAction,
  onSelect,
}: Readonly<RecordSingleAttentionProps>) {
  if (items.length === 0) return null
  const pending = items.filter(({ tone }) => tone).length

  return (
    <RecordGroup
      chevron="start"
      count={pending > 0 ? labels.attentionCount(pending) : undefined}
      title={labels.attention}
    >
      {items.map(({ actions = [], icon, id, meta, title, tone }) => {
        const Icon = icon ? icons[icon] : undefined
        return (
          <RecordGroupItem
            key={id}
            leading={
              Icon ? (
                <Icon
                  aria-hidden="true"
                  className={tone ? toneClassName[tone] : undefined}
                />
              ) : undefined
            }
            meta={meta}
            onClick={onSelect ? () => onSelect(id) : undefined}
            title={title}
            trailing={
              onAction && actions.length > 0 ? (
                <RecordGroupActionMenu
                  icon={DotsThreeIcon}
                  items={actions.map((action) => ({
                    ...action,
                    icon: action.icon ? icons[action.icon] : undefined,
                  }))}
                  label={`${actionsLabel}: ${title}`}
                  onSelect={(action) => onAction(id, action)}
                />
              ) : undefined
            }
          />
        )
      })}
    </RecordGroup>
  )
}
