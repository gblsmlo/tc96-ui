'use client'

import {
  Menu,
  MenuItem,
  MenuPopup,
  MenuRadioGroup,
  MenuRadioItem,
  MenuSeparator,
  MenuSub,
  MenuSubPopup,
  MenuSubTrigger,
  MenuTrigger,
} from '@tc96/primitives/menu'
import type { ReactElement } from 'react'
import type {
  RecordGroupActionMenuItem,
  RecordGroupActionMenuProps,
} from '../../core'
import { RecordGroupAction } from '../record-group-action/record-group-action'

function ChoiceItem({
  disabled,
  icon: Icon,
  label,
  onChoose,
  options,
  value,
}: Readonly<
  Pick<RecordGroupActionMenuItem, 'disabled' | 'icon' | 'label' | 'value'> & {
    onChoose: (value: string) => void
    options: NonNullable<RecordGroupActionMenuItem['options']>
  }
>) {
  return (
    <MenuSub>
      <MenuSubTrigger disabled={disabled}>
        {Icon ? <Icon aria-hidden="true" /> : null}
        {label}
      </MenuSubTrigger>
      <MenuSubPopup aria-label={label}>
        <MenuRadioGroup
          onValueChange={(next: string) => onChoose(next)}
          value={value ?? null}
        >
          {options.map(({ icon: OptionIcon, label: text, value: id }) => (
            <MenuRadioItem closeOnClick key={id} value={id}>
              {OptionIcon ? <OptionIcon aria-hidden="true" /> : null}
              {text}
            </MenuRadioItem>
          ))}
        </MenuRadioGroup>
      </MenuSubPopup>
    </MenuSub>
  )
}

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
          if (item.options)
            return (
              <ChoiceItem
                disabled={item.disabled}
                icon={Icon}
                key={id}
                label={text}
                onChoose={(value) => onSelect(id, value)}
                options={item.options}
                value={item.value}
              />
            )
          return (
            <MenuItem
              disabled={item.disabled}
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
