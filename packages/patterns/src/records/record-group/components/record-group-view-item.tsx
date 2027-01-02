'use client'

import { DotsThreeIcon } from '@phosphor-icons/react'
import { Checkbox } from '@tc96/primitives/checkbox'
import { IconFrame } from '@tc96/primitives/icon-frame'
import { Spinner } from '@tc96/primitives/spinner'
import { cn } from '@tc96/utils'
import type { ReactElement } from 'react'
import {
  PersonAvatar,
  type PersonPropertyOption,
} from '../../../properties/display/person/person-option-content'
import { RecordGroupAction } from '../composition/record-group-action/record-group-action'
import { RecordGroupActionMenu } from '../composition/record-group-action-menu/record-group-action-menu'
import { RecordGroupCollapsibleItem } from '../composition/record-group-collapsible-item/record-group-collapsible-item'
import { RecordGroupItem } from '../composition/record-group-item/record-group-item'
import type { RecordGroupActionMenuItem, RecordGroupViewProps } from '../core'
import type {
  RecordGroupListDefinition,
  RecordGroupListItem,
} from '../lib/record-group-schema'
import { StatusBadge } from '../../../status-badge/components/status-badge'
import { rowActionMenuItems } from '../lib/action-menu-items'
import { recordGroupRowHeightClassName } from '../lib/variants'
import { recordGroupToneColor, resolveRecordGroupIcon } from '../lib/view'
import { RecordGroupMutedText } from './record-group-muted-text'

type Icons = RecordGroupViewProps['icons']

type ActionOptions = Readonly<
  Record<string, readonly PersonPropertyOption[] | undefined>
>

const actionsOf = (
  schema: RecordGroupListDefinition,
  item: RecordGroupListItem,
  icons: Icons,
  options: ActionOptions | undefined,
): RecordGroupActionMenuItem[] =>
  (schema.actions ?? [])
    .filter((action) => item.actions?.includes(action.id) ?? true)
    .map((action) => ({
      ...action,
      icon: resolveRecordGroupIcon(action.icon, icons),
      options:
        options?.[action.id] ??
        action.options?.map(({ icon, label, value }) => ({
          icon: resolveRecordGroupIcon(icon, icons),
          label,
          value,
        })),
      value: item.actionValues?.[action.id],
    }))

function ItemActions({
  actions,
  disabled,
  itemTitle,
  menuLabel,
  onAction,
}: Readonly<{
  actions: readonly RecordGroupActionMenuItem[]
  disabled?: boolean
  itemTitle: string
  menuLabel: string
  onAction: (actionId: string, value?: string) => void
}>) {
  const [only] = actions
  if (only?.icon && !only.options && actions.length === 1)
    return (
      <RecordGroupAction
        disabled={disabled}
        icon={only.icon}
        label={`${only.label}: ${itemTitle}`}
        onClick={() => onAction(only.id)}
      />
    )

  return (
    <RecordGroupActionMenu
      disabled={disabled}
      icon={DotsThreeIcon}
      items={rowActionMenuItems(actions)}
      label={`${menuLabel}: ${itemTitle}`}
      onSelect={onAction}
    />
  )
}

function ItemMeta({ badge, text, textTitle }: Readonly<RecordGroupListItem>) {
  return (
    <span className="flex min-w-0 items-center justify-end gap-2">
      {badge ? (
        <StatusBadge status={badge.status}>{badge.label}</StatusBadge>
      ) : null}
      {text ? <RecordGroupMutedText text={text} title={textTitle} /> : null}
    </span>
  )
}

function ItemLeading({
  checkLabel,
  icons,
  item,
  onCheckedChange,
  schema,
}: Readonly<{
  checkLabel: string
  icons: Icons
  item: RecordGroupListItem
  onCheckedChange?: (checked: boolean) => void
  schema: RecordGroupListDefinition
}>) {
  const { checkDisabled, checked, pending, person } = item
  const Icon = resolveRecordGroupIcon(item.icon ?? schema.icon, icons)
  const plain = schema.iconVariant === 'plain'
  const slotSize = plain ? 'size-4' : 'size-6'

  if (pending)
    return (
      <span className={cn('flex items-center justify-center', slotSize)}>
        <Spinner />
      </span>
    )
  if (checked !== undefined)
    return (
      <span
        className={cn(
          'relative z-10 flex items-center justify-center',
          slotSize,
        )}
      >
        <Checkbox
          aria-label={`${checkLabel}: ${item.actionsName ?? item.title}`}
          checked={checked}
          disabled={checkDisabled || !onCheckedChange}
          onCheckedChange={(next) => onCheckedChange?.(next)}
        />
      </span>
    )
  if (person)
    return (
      <PersonAvatar
        option={{
          imageUrl: person.imageUrl,
          label: person.name,
          value: person.name,
        }}
        size="sm"
      />
    )
  if (!Icon) return null
  const color = recordGroupToneColor(item.tone)
  if (plain) return <Icon aria-hidden="true" style={{ color }} />
  return (
    <IconFrame color={color} shape="rounded" size="sm">
      <Icon aria-hidden="true" />
    </IconFrame>
  )
}

interface RecordGroupViewItemProps extends Pick<
  RecordGroupViewProps,
  'icons' | 'onItemAction' | 'onItemCheckedChange' | 'onItemOpen' | 'renderLink'
> {
  actionOptions?: ActionOptions
  actionsLabel: string
  checkLabel: string
  emptyLabel: string
  item: RecordGroupListItem
  schema: RecordGroupListDefinition
}

export function RecordGroupViewItem(
  props: Readonly<RecordGroupViewItemProps>,
): ReactElement {
  const { actionOptions, actionsLabel, checkLabel, emptyLabel, icons } = props
  const { item, onItemAction, onItemCheckedChange, onItemOpen } = props
  const { renderLink, schema } = props
  const hasIcon = resolveRecordGroupIcon(item.icon ?? schema.icon, icons)
  const hasLeading =
    hasIcon || item.pending || item.person || item.checked !== undefined
  const actions = onItemAction
    ? actionsOf(schema, item, icons, actionOptions)
    : []
  const { href, id, items, title } = item
  const meta = item.text || item.badge ? <ItemMeta {...item} /> : undefined
  const trailing =
    onItemAction && actions.length > 0 ? (
      <ItemActions
        actions={actions}
        disabled={item.pending}
        itemTitle={item.actionsName ?? title}
        menuLabel={actionsLabel}
        onAction={(actionId, ...chosen) =>
          onItemAction(id, actionId, ...chosen)
        }
      />
    ) : undefined

  if (items)
    return (
      <RecordGroupCollapsibleItem meta={meta} title={title} trailing={trailing}>
        {items.length > 0 ? (
          items.map((child) => (
            <RecordGroupViewItem {...props} item={child} key={child.id} />
          ))
        ) : (
          <p
            className={cn(
              'flex items-center text-muted-foreground text-sm',
              recordGroupRowHeightClassName,
            )}
          >
            {emptyLabel}
          </p>
        )}
      </RecordGroupCollapsibleItem>
    )

  return (
    <RecordGroupItem
      href={href}
      leading={
        hasLeading ? (
          <ItemLeading
            checkLabel={checkLabel}
            icons={icons}
            item={item}
            onCheckedChange={
              onItemCheckedChange
                ? (checked) => onItemCheckedChange(id, checked)
                : undefined
            }
            schema={schema}
          />
        ) : undefined
      }
      meta={meta}
      onClick={
        onItemOpen && href === undefined ? () => onItemOpen(id) : undefined
      }
      render={href === undefined ? undefined : renderLink?.(href)}
      title={
        item.checked ? (
          <span className="text-muted-foreground line-through">{title}</span>
        ) : (
          title
        )
      }
      trailing={trailing}
    />
  )
}
