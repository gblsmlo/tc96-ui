'use client'

import type { Icon as PhosphorIcon } from '@phosphor-icons/react'
import {
  MenuCheckboxItem,
  MenuGroup,
  MenuGroupLabel,
  MenuSeparator,
  MenuSub,
  MenuSubPopup,
  MenuSubTrigger,
} from '@tc96/ui/menu'
import type { ReactNode } from 'react'
import { ViewSettingsSection } from './view-settings'

export interface ViewSettingsFilterOption {
  /** Icon of the option. */
  icon?: ReactNode
  /** Text of the option. */
  label: string
  /** Value stored when the option is checked. */
  value: string
}

export interface ViewSettingsFilter {
  /** Text of the item that clears this filter. */
  allLabel: string
  /** Icon of the filter submenu. */
  icon?: PhosphorIcon
  /** Key of the filter in the values record. */
  id: string
  /** Text of the filter submenu. */
  label: string
  /** Options the user can check. */
  options: readonly ViewSettingsFilterOption[]
}

export type ViewSettingsFilterValues = Readonly<
  Record<string, readonly string[]>
>

export interface ViewSettingsFilterSectionProps {
  /** The filters, one submenu each. */
  filters: readonly ViewSettingsFilter[]
  /** Checked values per filter id. */
  filterValues: ViewSettingsFilterValues
  /** Title of the section. */
  label: string
  /** Called with the next values of every filter. */
  onFilterValuesChange: (values: ViewSettingsFilterValues) => void
}

const toggle = (selected: readonly string[], value: string) =>
  selected.includes(value)
    ? selected.filter((item) => item !== value)
    : [...selected, value]

/** Section with one multi-choice submenu per filter. */
export function ViewSettingsFilterSection({
  filters,
  filterValues,
  label,
  onFilterValuesChange,
}: Readonly<ViewSettingsFilterSectionProps>) {
  const setSelected = (id: string, selected: readonly string[]) =>
    onFilterValuesChange({ ...filterValues, [id]: selected })

  return (
    <ViewSettingsSection label={label}>
      {filters.map((filter) => {
        const { allLabel, icon: Icon, id, options } = filter
        const selected = filterValues[id] ?? []
        return (
          <MenuSub key={id}>
            <MenuSubTrigger>
              {Icon ? <Icon aria-hidden="true" /> : null}
              {filter.label}
            </MenuSubTrigger>
            <MenuSubPopup>
              <MenuGroup>
                <MenuGroupLabel>{filter.label}</MenuGroupLabel>
                <MenuCheckboxItem
                  checked={selected.length === 0}
                  closeOnClick={false}
                  onCheckedChange={() => setSelected(id, [])}
                >
                  {allLabel}
                </MenuCheckboxItem>
                <MenuSeparator />
                {options.map((option) => (
                  <MenuCheckboxItem
                    checked={selected.includes(option.value)}
                    closeOnClick={false}
                    key={option.value}
                    onCheckedChange={() =>
                      setSelected(id, toggle(selected, option.value))
                    }
                  >
                    {option.icon}
                    {option.label}
                  </MenuCheckboxItem>
                ))}
              </MenuGroup>
            </MenuSubPopup>
          </MenuSub>
        )
      })}
    </ViewSettingsSection>
  )
}
