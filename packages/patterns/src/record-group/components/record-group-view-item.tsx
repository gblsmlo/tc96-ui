'use client'

import { DotsThreeIcon } from '@phosphor-icons/react'
import { Checkbox } from '@tc96/primitives/checkbox'
import { IconFrame } from '@tc96/primitives/icon-frame'
import { Spinner } from '@tc96/primitives/spinner'
import type { ReactElement } from 'react'
import {
  PersonAvatar,
  type PersonPropertyOption,
} from '../../properties/display/person/person-option-content'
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

  const safe = actions.filter((action) => !action.destructive)
  const destructive = actions.filter((action) => action.destructive)

  return (
    <RecordGroupActionMenu
      disabled={disabled}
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

function ItemMeta({ badge, text, textTitle }: Readonly<RecordGroupListItem>) {
  return (
    <span className="flex min-w-0 items-center justify-end gap-2">
      {badge ? (
        <RecordStatusBadge color={recordGroupToneColor(badge.tone)}>
          {badge.label}
        </RecordStatusBadge>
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

  if (pending)
    return (
      <span className="flex size-6 items-center justify-center">
        <Spinner />
      </span>
    )
  if (checked !== undefined)
    return (
      <span className="relative z-10 flex size-6 items-center justify-center">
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
  if (schema.iconVariant === 'plain')
    return <Icon aria-hidden="true" style={{ color }} />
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
  item: RecordGroupListItem
  schema: RecordGroupListDefinition
}

export function RecordGroupViewItem({
  actionOptions,
  actionsLabel,
  checkLabel,
  icons,
  item,
  onItemAction,
  onItemCheckedChange,
  onItemOpen,
  renderLink,
  schema,
}: Readonly<RecordGroupViewItemProps>): ReactElement {
  const hasIcon = resolveRecordGroupIcon(item.icon ?? schema.icon, icons)
  const hasLeading =
    hasIcon || item.pending || item.person || item.checked !== undefined
  const actions = onItemAction
    ? actionsOf(schema, item, icons, actionOptions)
    : []
  const { href, id, title } = item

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
      meta={item.text || item.badge ? <ItemMeta {...item} /> : undefined}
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
      trailing={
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
      }
    />
  )
}
