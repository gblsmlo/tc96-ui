export interface CommandEntry {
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

export const commandEntries: CommandEntry[] = commandGroups.flatMap(
  (group) => group.items,
)

export const disabledCommandValue = 'billing'

export interface CommandControls {
  dialog: boolean
  disabledItem: boolean
  empty: string
  footer: boolean
  groups: boolean
  label: string
  panel: boolean
  placeholder: string
  query: string
  separators: boolean
  shortcuts: boolean
  trigger: string
}

export const commandControlArgs: CommandControls = {
  dialog: true,
  disabledItem: false,
  empty: 'No results found.',
  footer: true,
  groups: true,
  label: 'Command palette',
  panel: true,
  placeholder: 'Search for apps and commands…',
  query: '',
  separators: true,
  shortcuts: true,
  trigger: 'Open command palette',
}
