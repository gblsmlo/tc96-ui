export interface DatePropertyLabels {
  clear: string
  fallback: string
}

export interface DateRangePropertyLabels {
  clear: string
  /** Label while neither end is set. */
  fallback: string
  /** Word before a start with no end. */
  from: string
  /** Word before an end with no start. */
  until: string
}

export interface SchedulePropertyLabels {
  addReminder: string
  allDay: string
  back: string
  clearUntil: string
  daily: string
  end: string
  fallback: string
  frequency: string
  monthly: string
  nextWeek: string
  noDate: string
  noReminders: string
  noRepeat: string
  oneDayBefore: string
  oneHourBefore: string
  presets: string
  reminders: string
  removeReminder: string
  repeat: string
  start: string
  tenMinutesBefore: string
  thirtyMinutesBefore: string
  thisWeekend: string
  time: string
  today: string
  tomorrow: string
  until: string
  untilFallback: string
  weekdays: string
  weekly: string
  yearly: string
}

export interface SelectPropertyLabels {
  /** Command under a searchable list that creates an option. */
  create?: string
  empty: string
  /** Label of the option `allowEmpty` adds. */
  emptyOption: string
  /** Text of a value no option declares. */
  fallback: string
  search: string
}

export interface TextPropertyLabels {
  copy: string
  /** Text while the value is empty. */
  fallback: string
  /** Names the link of a web address. */
  open: string
  /** Names the add button; defaults to `fallback`. */
  add?: string
  /** Placeholder of the field; defaults to `fallback`. */
  inputPlaceholder?: string
}

export interface PropertyEntryListLabels {
  /** Names the add trigger and its popup. */
  add: string
  addAnother: string
  duplicate: string
  entries: readonly string[]
  invalid: string
  remove: string
  removeEntry: (entry: string) => string
  save: string
  /** Shown in the empty fields of the popup. */
  inputPlaceholder?: string
}

export type EmailPropertyLabels = PropertyEntryListLabels

export interface PhoneInputLabels {
  /** Names the country trigger, before `: <country>`. */
  country: string
  countryEmpty: string
  countryList: string
  countrySearch: string
}

export interface PhonePropertyLabels
  extends PropertyEntryListLabels, PhoneInputLabels {
  required: string
}

export interface PeoplePropertyLabels {
  /** Names the add button once someone is applied. */
  add: string
  count: (count: number) => string
  /** Message of the open list with no option. */
  empty: string
  /** Status line at the top of the open list while loading. */
  loading: string
  /** Names each remove button, before the name of its person. */
  remove: string
}

export interface TagsPropertyLabels {
  /** Text of the empty add chip and name of the `+` chip. */
  add: string
  count: (count: number) => string
  /** Message of an open list with no option. */
  empty: string
  loading: string
  /** Starts the name of each remove button, before the tag label. */
  remove: string
}

export interface AttachmentPropertyLabels {
  remove: string
}

export interface FilesPropertyLabels {
  add: string
  remove: (name: string) => string
}

export interface PropertyCollectionLabels {
  error: string
  loading: string
  retry: string
  /** Accessible name of the menu trigger. */
  trigger: string
}

export interface PropertyLabels {
  attachment: AttachmentPropertyLabels
  collection: PropertyCollectionLabels
  date: DatePropertyLabels
  dateRange: DateRangePropertyLabels
  email: EmailPropertyLabels
  files: FilesPropertyLabels
  people: PeoplePropertyLabels
  phone: PhonePropertyLabels
  phoneInput: PhoneInputLabels
  schedule: SchedulePropertyLabels
  select: SelectPropertyLabels
  tags: TagsPropertyLabels
  text: TextPropertyLabels
}

const phoneInputLabels: PhoneInputLabels = {
  country: 'Country',
  countryEmpty: 'No country found.',
  countryList: 'Select country',
  countrySearch: 'Search country',
}

export const defaultPropertyLabels: PropertyLabels = {
  attachment: { remove: 'Remove attachment' },
  files: { add: 'Attach file', remove: (name) => `Remove ${name}` },
  collection: {
    error: "Couldn't load the properties.",
    loading: 'Loading properties…',
    retry: 'Try again',
    trigger: 'Adjust properties',
  },
  date: { clear: 'Clear date', fallback: 'No date' },
  dateRange: {
    clear: 'Clear period',
    fallback: 'No period',
    from: 'From',
    until: 'Until',
  },
  email: {
    add: 'Add email',
    addAnother: 'Add another',
    duplicate: 'This email is already in the list.',
    entries: ['Primary', 'Secondary'],
    inputPlaceholder: 'name@example.com',
    invalid: 'Enter a valid email.',
    remove: 'Remove email',
    removeEntry: (entry) => `Remove ${entry} email`,
    save: 'Save',
  },
  people: {
    add: 'Add person',
    count: (count) => `${count} ${count === 1 ? 'person' : 'people'}`,
    empty: 'No people found.',
    loading: 'Loading people…',
    remove: 'Remove',
  },
  phone: {
    ...phoneInputLabels,
    add: 'Add phone',
    addAnother: 'Add another',
    duplicate: 'This phone is already in the list.',
    entries: ['Primary', 'Secondary'],
    invalid: 'Enter a valid phone number.',
    remove: 'Remove phone',
    removeEntry: (entry) => `Remove ${entry} phone`,
    required: 'Enter a phone number.',
    save: 'Save',
  },
  phoneInput: phoneInputLabels,
  schedule: {
    addReminder: 'Add reminder',
    allDay: 'All day',
    back: 'Back',
    clearUntil: 'Clear date',
    daily: 'Daily',
    end: 'End',
    fallback: 'No date',
    frequency: 'Frequency',
    monthly: 'Monthly',
    nextWeek: 'Next week',
    noDate: 'No date',
    noReminders: 'No reminders found.',
    noRepeat: 'Does not repeat',
    oneDayBefore: '1 day before',
    oneHourBefore: '1 hour before',
    presets: 'Date shortcuts',
    reminders: 'Reminders',
    removeReminder: 'Remove reminder',
    repeat: 'Repeat',
    start: 'Start',
    tenMinutesBefore: '10 min before',
    thirtyMinutesBefore: '30 min before',
    thisWeekend: 'This weekend',
    time: 'Time',
    today: 'Today',
    tomorrow: 'Tomorrow',
    until: 'Until',
    untilFallback: 'No end',
    weekdays: 'Weekdays',
    weekly: 'Weekly',
    yearly: 'Yearly',
  },
  select: {
    create: 'Create new',
    empty: 'No options found.',
    emptyOption: 'None',
    fallback: '—',
    search: 'Search',
  },
  tags: {
    add: 'Add tag',
    count: (count) => `${count} ${count === 1 ? 'tag' : 'tags'}`,
    empty: 'No tags found.',
    loading: 'Loading tags…',
    remove: 'Remove tag',
  },
  text: { copy: 'Copy', fallback: 'Not set', open: 'Open in a new tab' },
}

export interface PropertyAriaLabels {
  assigned: string
  date: string
  dateRange: string
  email: string
  people: string
  person: string
  phone: string
  tags: string
}

export interface PropertyPlaceholders {
  assigned: string
  email: string
  people: string
  person: string
  phone: string
  tags: string
}

export const defaultPropertyAriaLabels: PropertyAriaLabels = {
  assigned: 'Assignee',
  date: 'Date',
  dateRange: 'Period',
  email: 'Emails',
  people: 'People',
  person: 'Person',
  phone: 'Phones',
  tags: 'Tags',
}

export const defaultPropertyPlaceholders: PropertyPlaceholders = {
  assigned: 'No assignee',
  email: 'No email',
  people: 'Add person',
  person: 'No assignee',
  phone: 'No phone',
  tags: 'Add a tag',
}

export function resolvePropertyLabels<TLabels extends object>(
  defaults: TLabels,
  overrides: Partial<TLabels> | undefined,
): TLabels {
  const resolved = { ...defaults }

  for (const [key, value] of Object.entries(overrides ?? {})) {
    if (value !== undefined) Object.assign(resolved, { [key]: value })
  }

  return resolved
}
