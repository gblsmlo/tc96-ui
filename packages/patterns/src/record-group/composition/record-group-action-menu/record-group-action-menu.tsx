'use client'

import {
  Menu,
  MenuItem,
  MenuPopup,
  MenuSeparator,
  MenuTrigger,
} from '@tc96/primitives/menu'
import type { ReactElement } from 'react'
import type { RecordGroupActionMenuProps } from '../../core'
import { RecordGroupAction } from '../record-group-action/record-group-action'

/** A `RecordGroupAction` that opens a menu, such as the types a group can add or the commands of one row. Without `items` it renders nothing. */
export function RecordGroupActionMenu({
  disabled,
  icon,
  items,
  label,
  onSelect,
}: Readonly<RecordGroupActionMenuProps>): ReactElement | null {
  if (items.length === 0) return null

  return (
    <Menu>
      <MenuTrigger
        disabled={disabled}
        render={<RecordGroupAction icon={icon} label={label} />}
      />
      <MenuPopup
        align="end"
        aria-label={label}
        data-slot="record-group-action-menu"
      >
        {items.map((item, index) => {
          if ('type' in item) {
            // oxlint-disable-next-line react/no-array-index-key -- a separator has no id
            return <MenuSeparator key={`separator-${index}`} />
          }
          const { destructive, icon: Icon, id, label: text } = item
          return (
            <MenuItem
              key={id}
              onClick={() => onSelect(id)}
              variant={destructive ? 'destructive' : 'default'}
            >
              {Icon ? <Icon aria-hidden="true" /> : null}
              {text}
            </MenuItem>
          )
        })}
      </MenuPopup>
    </Menu>
  )
}
