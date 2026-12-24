'use client'

import { DotsThreeIcon } from '@phosphor-icons/react'
import { IconFrame } from '@tc96/primitives/icon-frame'
import type { ReactElement } from 'react'
import { RecordGroupAction } from '../composition/record-group-action/record-group-action'
import { RecordGroupActionMenu } from '../composition/record-group-action-menu/record-group-action-menu'
import { RecordGroupItem } from '../composition/record-group-item/record-group-item'
import { RecordStatusBadge } from '../composition/record-status-badge/record-status-badge'
import type { RecordGroupActionMenuItem, RecordGroupViewProps } from '../core'
import type {
  RecordGroupListDefinition,
  RecordGroupListItem,
} from '../lib/record-group-schema'
import { recordGroupToneColor, resolveRecordGroupIcon } from '../lib/view'
import { RecordGroupMutedText } from './record-group-muted-text'

type Icons = RecordGroupViewProps['icons']

const actionsOf = (
  schema: RecordGroupListDefinition,
  item: RecordGroupListItem,
  icons: Icons,
): RecordGroupActionMenuItem[] =>
  (schema.actions ?? [])
    .filter((action) => item.actions?.includes(action.id) ?? true)
    .map((action) => ({
      ...action,
      icon: resolveRecordGroupIcon(action.icon, icons),
    }))

function ItemActions({
  actions,
  itemTitle,
  menuLabel,
  onAction,
}: Readonly<{
  actions: readonly RecordGroupActionMenuItem[]
  itemTitle: string
  menuLabel: string
  onAction: (actionId: string) => void
}>) {
  const [only] = actions
  if (only?.icon && actions.length === 1)
    return (
      <RecordGroupAction
        icon={only.icon}
        label={`${only.label}: ${itemTitle}`}
        onClick={() => onAction(only.id)}
      />
    )

  const safe = actions.filter((action) => !action.destructive)
  const destructive = actions.filter((action) => action.destructive)

  return (
    <RecordGroupActionMenu
      icon={DotsThreeIcon}
      items={[
        ...safe,
        ...(safe.length > 0 && destructive.length > 0
          ? [{ type: 'separator' } as const]
          : []),
        ...destructive,
      ]}
      label={`${menuLabel}: ${itemTitle}`}
      onSelect={onAction}
    />
  )
}

function ItemMeta({ badge, text }: Readonly<RecordGroupListItem>) {
  return (
    <span className="flex min-w-0 items-center justify-end gap-2">
      {text ? <RecordGroupMutedText text={text} /> : null}
      {badge ? (
        <RecordStatusBadge color={recordGroupToneColor(badge.tone)}>
          {badge.label}
        </RecordStatusBadge>
      ) : null}
    </span>
  )
}

interface RecordGroupViewItemProps extends Pick<
  RecordGroupViewProps,
  'icons' | 'onItemAction' | 'onItemOpen' | 'renderLink'
> {
  actionsLabel: string
  item: RecordGroupListItem
  schema: RecordGroupListDefinition
}

export function RecordGroupViewItem({
  actionsLabel,
  icons,
  item,
  onItemAction,
  onItemOpen,
  renderLink,
  schema,
}: Readonly<RecordGroupViewItemProps>): ReactElement {
  const Icon = resolveRecordGroupIcon(item.icon ?? schema.icon, icons)
  const actions = onItemAction ? actionsOf(schema, item, icons) : []
  const { href, id, title } = item

  return (
    <RecordGroupItem
      href={href}
      leading={
        Icon ? (
          <IconFrame
            color={recordGroupToneColor(item.tone)}
            shape="rounded"
            size="sm"
          >
            <Icon aria-hidden="true" />
          </IconFrame>
        ) : undefined
      }
      meta={item.text || item.badge ? <ItemMeta {...item} /> : undefined}
      onClick={
        onItemOpen && href === undefined ? () => onItemOpen(id) : undefined
      }
      render={href === undefined ? undefined : renderLink?.(href)}
      title={title}
      trailing={
        onItemAction && actions.length > 0 ? (
          <ItemActions
            actions={actions}
            itemTitle={title}
            menuLabel={actionsLabel}
            onAction={(actionId) => onItemAction(id, actionId)}
          />
        ) : undefined
      }
    />
  )
}
