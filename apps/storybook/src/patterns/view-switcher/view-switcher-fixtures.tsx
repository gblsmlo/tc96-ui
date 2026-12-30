import {
  defineViewSwitcher,
  type ViewSwitcherChangeDetails,
  type ViewSwitcherProps,
} from '@tc96/patterns'

export const contactViews = defineViewSwitcher({
  defaultView: 'all',
  groups: [
    {
      id: 'fixed',
      label: 'Views',
      views: [
        { icon: 'list', id: 'all', label: 'All contacts' },
        { icon: 'assignee', id: 'mine', label: 'My contacts' },
      ],
    },
    {
      actions: ['rename', 'duplicate', 'delete', 'update'],
      id: 'saved',
      label: 'Saved',
      showLabel: true,
    },
  ],
  labels: { modified: '{label} (edited)' },
  search: {},
})

export const viewCounts = { all: 248, mine: 32, overdue: 7, recent: 12 }

export const formatContactCount = (label: string, count: number | string) =>
  `${label}, ${count} contacts`

export const savedViews = {
  saved: [
    { id: 'recent', label: 'Contacted this week' },
    { id: 'overdue', label: 'Waiting for a reply' },
  ],
}

const noAction = () => undefined

export const viewSwitcherArgs = {
  counts: viewCounts,
  formatCountLabel: formatContactCount,
  onAction: noAction,
  onCreate: noAction,
  onValueChange: noAction as (
    next: string,
    details: ViewSwitcherChangeDetails,
  ) => void,
  schema: contactViews,
  views: savedViews,
}

export const viewSwitcherControls = {
  include: ['modified', 'pending'] satisfies (keyof ViewSwitcherProps<
    typeof contactViews
  >)[],
}

export const toolbarParameters = { layout: 'padded' } as const
