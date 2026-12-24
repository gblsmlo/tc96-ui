import type { Decorator } from '@storybook/react-vite'
import {
  CollectionToolbar,
  defineViewSwitcher,
  type ViewSwitcherChangeDetails,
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

const noAction = () => undefined

export const viewSwitcherArgs = {
  counts: { all: 248, mine: 32, overdue: 7, recent: 12 },
  formatCountLabel: (label: string, count: number | string) =>
    `${label}, ${count} contacts`,
  onAction: noAction,
  onCreate: noAction,
  onValueChange: noAction as (
    next: string,
    details: ViewSwitcherChangeDetails,
  ) => void,
  schema: contactViews,
  views: {
    saved: [
      { id: 'recent', label: 'Contacted this week' },
      { id: 'overdue', label: 'Waiting for a reply' },
    ],
  },
}

export const inToolbar: Decorator = (Story) => (
  <CollectionToolbar aria-label="Contacts" left={<Story />} />
)

export const toolbarParameters = { layout: 'padded' } as const
