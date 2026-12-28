import { propertyLabels } from '@tc96/primitives/lib/vocabulary'
import type { RecordDialogLegal2Labels } from './types'

const plural = (count: number, one: string, many: string) =>
  `${count} ${count === 1 ? one : many}`

export const defaultRecordDialogLegal2Labels: RecordDialogLegal2Labels = {
  back: 'Back',
  cancel: 'Cancel',
  close: 'Close',
  count: {
    byHand: 'Enter the dates by hand',
    captions: {
      available: (day) => `Available ${day}`,
      fatal: (day) => `Fatal ${day}`,
      published: (day) => `Published ${day}`,
    },
    counting: 'Counting the days',
    days: (days, regime) =>
      regime === 'business'
        ? plural(days, 'business day', 'business days')
        : plural(days, 'calendar day', 'calendar days'),
    fatal: 'Fatal date',
    heading: 'Count',
    incomplete: 'Fill in the days to see the dates.',
    internal: 'Internal date',
    offset: (days) =>
      days === 0
        ? 'On the same day'
        : `${plural(days, 'business day', 'business days')} before`,
    offsetLabel: 'Distance to the fatal date',
    overdue: (days) => `Already past: ${plural(days, 'day', 'days')} overdue`,
    skipped: (days) => `${plural(days, 'day', 'days')} not counted`,
    skippedDays: (days) => plural(days, 'day', 'days'),
  },
  custom: 'Custom',
  customDays: 'Days',
  failed: 'Could not create the deadline.',
  fields: {
    availableOn: { fallback: 'Choose date', label: 'Available on' },
    custom: { fallback: 'Days', label: 'Count' },
    doubled: { fallback: '', label: 'Doubled' },
    doublingReason: {
      fallback: 'Public treasury, separate attorneys…',
      label: 'Doubling reason',
    },
    fatalDate: { fallback: 'Choose date', label: 'Fatal date' },
    internalDate: {
      fallback: '2 business days before the fatal one',
      label: 'Internal date',
    },
    kind: { fallback: 'Choose type', label: propertyLabels.type },
    manualReason: { fallback: 'Why the date was not counted', label: 'Reason' },
    owner: { fallback: 'Choose owner', label: propertyLabels.owner },
  },
  manual: { back: 'Back to the count', notice: 'No automatic count.' },
  name: { fallback: 'Name the deadline', label: 'Deadline name' },
  origin: {
    active: 'Has an active deadline',
    activeDeadline: (name, day) => `${name}, fatal ${day}`,
    empty: 'No lawsuit found.',
    lawsuits: 'Lawsuits',
    publications: 'Publications to decide',
    results: 'Where the deadline comes from',
    search: 'Search a lawsuit by title or number',
    submit: 'Continue',
    submitting: 'Opening',
  },
  publication: { heading: 'Publication', read: 'Read it all' },
  regime: 'Kind of day',
  regimes: { business: 'business days', calendar: 'calendar days' },
  required: 'Required',
  submit: 'Create deadline',
  submitting: 'Creating',
  title: 'New deadline',
}

export function resolveRecordDialogLegal2Labels(
  labels: Partial<RecordDialogLegal2Labels> | undefined,
): RecordDialogLegal2Labels {
  const base = defaultRecordDialogLegal2Labels
  return {
    ...base,
    ...labels,
    count: {
      ...base.count,
      ...labels?.count,
      captions: { ...base.count.captions, ...labels?.count?.captions },
    },
    fields: { ...base.fields, ...labels?.fields },
    manual: { ...base.manual, ...labels?.manual },
    name: { ...base.name, ...labels?.name },
    origin: { ...base.origin, ...labels?.origin },
    publication: { ...base.publication, ...labels?.publication },
    regimes: { ...base.regimes, ...labels?.regimes },
  }
}
