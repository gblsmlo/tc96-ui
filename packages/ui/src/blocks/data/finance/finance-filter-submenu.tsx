import type { Icon as PhosphorIcon } from '@phosphor-icons/react'
import {
  MenuCheckboxItem,
  MenuGroup,
  MenuGroupLabel,
  MenuRadioGroup,
  MenuRadioItem,
  MenuSeparator,
  MenuSub,
  MenuSubPopup,
  MenuSubTrigger,
} from '@tc96/ui/menu'
import type { PropertyIcon } from '@tc96/ui/patterns/properties/core'
import { Skeleton } from '@tc96/ui/skeleton'
import { Fragment } from 'react'

export interface FinanceMultiFilterOption {
  group?: string
  id: string
  label: string
}

export interface FinanceMultiFilterSubmenuProps {
  /** Label of the option that clears the filter. */
  allLabel: string
  /** Icon rendered before the text. */
  icon: PhosphorIcon
  /** Accessible name of the element. */
  label: string
  /** Shows the loading state. */
  loading?: boolean
  /** Called with the new value when the user changes it. */
  onValueChange: (ids: string[]) => void
  /** Options of the control as `{ id, label }` items. */
  options: readonly FinanceMultiFilterOption[]
  /** Short text summarizing the value. */
  summary: (count: number) => string
  /** The current value. */
  value: readonly string[]
}

const loadingRows = ['loading-1', 'loading-2', 'loading-3']

const groupsOf = (options: readonly FinanceMultiFilterOption[]) => {
  const groups: { label?: string; options: FinanceMultiFilterOption[] }[] = []
  for (const option of options) {
    const found = groups.find((group) => group.label === option.group)
    if (found) found.options.push(option)
    else groups.push({ label: option.group, options: [option] })
  }
  return groups
}

/** Filter submenu of the `Finance` toolbar: several choices of a catalog. Reports the choice through `onChange`; it never filters. */
export function FinanceMultiFilterSubmenu({
  allLabel,
  icon: Icon,
  label,
  loading = false,
  onValueChange,
  options,
  summary,
  value,
}: Readonly<FinanceMultiFilterSubmenuProps>) {
  const selected = options.filter((option) => value.includes(option.id))
  const current =
    value.length === 0
      ? allLabel
      : selected.length === 1 && value.length === 1
        ? (selected[0]?.label ?? summary(value.length))
        : summary(value.length)

  const renderOption = (option: FinanceMultiFilterOption) => (
    <MenuCheckboxItem
      checked={value.includes(option.id)}
      closeOnClick={false}
      key={option.id}
      onCheckedChange={(checked) =>
        onValueChange(
          checked
            ? [...value, option.id]
            : value.filter((id) => id !== option.id),
        )
      }
    >
      {option.label}
    </MenuCheckboxItem>
  )

  return (
    <MenuSub>
      <MenuSubTrigger>
        <Icon aria-hidden="true" />
        {label}
        <span
          className="flex-1 truncate text-end text-muted-foreground"
          data-slot="view-settings-current-value"
        >
          {current}
        </span>
      </MenuSubTrigger>
      <MenuSubPopup aria-busy={loading || undefined}>
        <MenuCheckboxItem
          checked={value.length === 0}
          closeOnClick={false}
          onCheckedChange={() => {
            if (value.length > 0) onValueChange([])
          }}
        >
          {allLabel}
        </MenuCheckboxItem>
        <MenuSeparator />
        {loading
          ? loadingRows.map((key) => (
              <div
                aria-hidden="true"
                className="flex min-h-8 items-center ps-2 pe-2.5 sm:min-h-7"
                key={key}
              >
                <Skeleton className="h-3.5 w-full" />
              </div>
            ))
          : groupsOf(options).map((group) =>
              group.label ? (
                <MenuGroup key={group.label}>
                  <MenuGroupLabel>{group.label}</MenuGroupLabel>
                  {group.options.map(renderOption)}
                </MenuGroup>
              ) : (
                <Fragment key="ungrouped">
                  {group.options.map(renderOption)}
                </Fragment>
              ),
            )}
      </MenuSubPopup>
    </MenuSub>
  )
}

export const financeAllValue = '__all__'

export interface FinanceSingleFilterSubmenuProps {
  /** Label of the option that clears the filter. */
  allLabel?: string
  /** Icon rendered before the text. */
  icon: PhosphorIcon
  /** Accessible name of the element. */
  label: string
  /** Shows the loading state. */
  loading?: boolean
  /** Called with the new value when the user changes it. */
  onValueChange: (id: string | null) => void
  /** Options of the control as `{ id, label }` items. */
  options: readonly { icon?: PropertyIcon; id: string; label: string }[]
  /** The current value. */
  value: string | null
}

/** Filter submenu of the `Finance` toolbar: one choice of a catalog. Reports the choice through `onChange`; it never filters. */
export function FinanceSingleFilterSubmenu({
  allLabel,
  icon: Icon,
  label,
  loading = false,
  onValueChange,
  options,
  value,
}: Readonly<FinanceSingleFilterSubmenuProps>) {
  const current = value
    ? (options.find((option) => option.id === value)?.label ?? '')
    : (allLabel ?? '')

  return (
    <MenuSub>
      <MenuSubTrigger>
        <Icon aria-hidden="true" />
        {label}
        <span
          className="flex-1 truncate text-end text-muted-foreground"
          data-slot="view-settings-current-value"
        >
          {current}
        </span>
      </MenuSubTrigger>
      <MenuSubPopup aria-busy={loading || undefined}>
        {allLabel ? (
          <>
            <MenuRadioGroup
              onValueChange={() => onValueChange(null)}
              value={value === null ? financeAllValue : null}
            >
              <MenuRadioItem value={financeAllValue}>{allLabel}</MenuRadioItem>
            </MenuRadioGroup>
            <MenuSeparator />
          </>
        ) : null}
        <MenuRadioGroup
          onValueChange={(next: string) => onValueChange(next)}
          value={value}
        >
          {loading
            ? loadingRows.map((key) => (
                <div
                  aria-hidden="true"
                  className="flex min-h-8 items-center ps-2 pe-2.5 sm:min-h-7"
                  key={key}
                >
                  <Skeleton className="h-3.5 w-full" />
                </div>
              ))
            : options.map((option) => (
                <MenuRadioItem key={option.id} value={option.id}>
                  {option.icon ? (
                    <option.icon className="size-4 shrink-0 text-muted-foreground" />
                  ) : null}
                  {option.label}
                </MenuRadioItem>
              ))}
        </MenuRadioGroup>
      </MenuSubPopup>
    </MenuSub>
  )
}
