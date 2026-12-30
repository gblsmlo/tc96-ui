import type { Command } from '@tc96/patterns'
import type { ComponentProps } from 'react'

export interface CommandEntry {
  disabled?: boolean
  label: string
  shortcut?: string
  value: string
}

export interface CommandEntryGroup {
  items: CommandEntry[]
  value: string
}

export const commandGroups: CommandEntryGroup[] = [
  {
    items: [
      { label: 'Calendar', value: 'calendar' },
      { label: 'Search emoji', value: 'search-emoji' },
      { label: 'Calculator', value: 'calculator' },
    ],
    value: 'Suggestions',
  },
  {
    items: [
      { label: 'Profile', shortcut: '⌘P', value: 'profile' },
      { label: 'Billing', shortcut: '⌘B', value: 'billing' },
      { label: 'Keyboard shortcuts', shortcut: '⌘/', value: 'shortcuts' },
    ],
    value: 'Settings',
  },
]

export const commandGroupsWithDisabledItem: CommandEntryGroup[] =
  commandGroups.map((group) => ({
    ...group,
    items: group.items.map((item) =>
      item.value === 'billing' ? { ...item, disabled: true } : item,
    ),
  }))

export const commandControls = {
  include: ['disabled', 'limit'] satisfies (keyof ComponentProps<
    typeof Command
  >)[],
}
