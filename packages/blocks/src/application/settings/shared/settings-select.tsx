import {
  Select,
  SelectItem,
  SelectPopup,
  SelectTrigger,
  SelectValue,
} from '@tc96/primitives/select'
import type { SettingsOption } from './types'

interface SettingsSelectProps {
  ariaLabel: string
  items: SettingsOption[]
  onValueChange?: (value: string) => void
  value: string
}

/** Select of the settings blocks that reports a value only when one is picked. */
export function SettingsSelect({
  ariaLabel,
  items,
  onValueChange,
  value,
}: Readonly<SettingsSelectProps>) {
  return (
    <Select
      items={items}
      onValueChange={(next) => {
        if (next) onValueChange?.(next)
      }}
      value={value}
    >
      <SelectTrigger aria-label={ariaLabel} className="w-44">
        <SelectValue />
      </SelectTrigger>
      <SelectPopup listProps={{ 'aria-label': ariaLabel }}>
        {items.map((item) => (
          <SelectItem key={item.value} value={item.value}>
            {item.label}
          </SelectItem>
        ))}
      </SelectPopup>
    </Select>
  )
}
