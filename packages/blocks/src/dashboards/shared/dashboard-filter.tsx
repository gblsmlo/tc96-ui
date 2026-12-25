import { ToggleGroup, ToggleGroupItem } from '@tc96/primitives/toggle-group'
import type { DashboardFilterOption } from './types'

export interface DashboardFilterProps {
  /** Accessible name of the filter group. */
  label: string
  /** Called with the new value. */
  onValueChange: (value: string) => void
  /** Options to choose from. */
  options: DashboardFilterOption[]
  /** Value of the selected option. */
  value: string
}

/** Single-choice pill group that filters a dashboard table. */
export function DashboardFilter({
  label,
  onValueChange,
  options,
  value,
}: Readonly<DashboardFilterProps>) {
  return (
    <ToggleGroup
      aria-label={label}
      onValueChange={(next) => {
        const [picked] = next as string[]
        if (picked !== undefined) onValueChange(picked)
      }}
      size="sm"
      value={[value]}
    >
      {options.map((option) => (
        <ToggleGroupItem
          data-filter={option.value}
          key={option.value}
          value={option.value}
        >
          {option.label}{' '}
          {option.count === undefined ? null : (
            <span className="text-muted-foreground tabular-nums">
              {option.count}
            </span>
          )}
        </ToggleGroupItem>
      ))}
    </ToggleGroup>
  )
}
