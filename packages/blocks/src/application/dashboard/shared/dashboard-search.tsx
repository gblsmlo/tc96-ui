import { MagnifyingGlassIcon } from '@phosphor-icons/react'
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from '@tc96/primitives/input-group'

export interface DashboardSearchProps {
  /** Accessible name and placeholder of the search input. */
  label: string
  /** Called with the new value. */
  onValueChange: (value: string) => void
  /** Current search text. */
  value: string
}

/** Search input that sits in a panel header. */
export function DashboardSearch({
  label,
  onValueChange,
  value,
}: Readonly<DashboardSearchProps>) {
  return (
    <InputGroup className="w-full sm:w-64">
      <InputGroupAddon>
        <MagnifyingGlassIcon aria-hidden="true" />
      </InputGroupAddon>
      <InputGroupInput
        aria-label={label}
        onValueChange={(next) => onValueChange(next)}
        placeholder={label}
        type="search"
        value={value}
      />
    </InputGroup>
  )
}
