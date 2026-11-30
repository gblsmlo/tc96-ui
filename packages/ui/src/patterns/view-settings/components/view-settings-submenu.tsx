'use client'

import type { Icon as PhosphorIcon } from '@phosphor-icons/react'
import {
  MenuGroup,
  MenuGroupLabel,
  MenuRadioGroup,
  MenuRadioItem,
  MenuSeparator,
  MenuSub,
  MenuSubPopup,
  MenuSubTrigger,
} from '@tc96/ui/menu'
import type { ReactElement, ReactNode } from 'react'

export interface ViewSettingsOption<TValue extends string = string> {
  icon?: ReactNode
  label: string
  value: TValue
}

export interface ViewSettingsSubmenuAll {
  label: string
  onSelect: () => void
}

export interface ViewSettingsSubmenuProps<TValue extends string = string> {
  all?: ViewSettingsSubmenuAll
  icon?: PhosphorIcon
  label: string
  onValueChange: (value: TValue) => void
  options: readonly ViewSettingsOption<TValue>[]
  value?: TValue
}

const allValue = 'all'

export function ViewSettingsSubmenu<TValue extends string = string>({
  all,
  icon: Icon,
  label,
  onValueChange,
  options,
  value,
}: Readonly<ViewSettingsSubmenuProps<TValue>>): ReactElement {
  const current = options.find((option) => option.value === value)
  const allChecked = Boolean(all) && value === undefined

  return (
    <MenuSub>
      <MenuSubTrigger>
        {current?.icon ?? (Icon ? <Icon aria-hidden="true" /> : null)}
        {label}
        <span
          className="flex-1 truncate text-end text-muted-foreground"
          data-slot="view-settings-current-value"
        >
          {current?.label ?? (allChecked ? all?.label : undefined)}
        </span>
      </MenuSubTrigger>
      <MenuSubPopup>
        {all ? (
          <>
            <MenuGroup>
              <MenuGroupLabel>{label}</MenuGroupLabel>
              <MenuRadioGroup
                onValueChange={() => all.onSelect()}
                value={allChecked ? allValue : null}
              >
                <MenuRadioItem value={allValue}>{all.label}</MenuRadioItem>
              </MenuRadioGroup>
            </MenuGroup>
            <MenuSeparator />
          </>
        ) : null}
        <MenuRadioGroup
          onValueChange={(next: TValue) => onValueChange(next)}
          value={value ?? null}
        >
          {options.map((option) => (
            <MenuRadioItem key={option.value} value={option.value}>
              {option.icon}
              {option.label}
            </MenuRadioItem>
          ))}
        </MenuRadioGroup>
      </MenuSubPopup>
    </MenuSub>
  )
}
