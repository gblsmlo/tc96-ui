import type { Decorator } from '@storybook/react-vite'
import { CollectionToolbar, defineViewSettings } from '@tc96/patterns'

const layoutDefaults = {
  density: 'comfortable',
  fields: ['owner', 'signed'],
  groupBy: 'none',
  owner: null,
  tags: [],
} as const

export const documentSettings = defineViewSettings({
  defaults: {
    layouts: {
      kanban: layoutDefaults,
      list: layoutDefaults,
      table: layoutDefaults,
    },
    mode: 'table',
  },
  fields: {
    fields: [
      { icon: 'assignee', id: 'owner', label: 'Owner', typeLabel: 'Person' },
      { icon: 'dueDate', id: 'signed', label: 'Signed on', typeLabel: 'Date' },
      { icon: 'tags', id: 'folder', label: 'Folder', typeLabel: 'Text' },
    ],
    id: 'fields',
    label: 'Fields',
  },
  layouts: [{ defaults: { groupBy: 'folder' }, layout: 'kanban' }],
  modes: [
    { icon: 'table', label: 'Table', value: 'table' },
    { icon: 'list', label: 'List', value: 'list' },
    { icon: 'kanban', label: 'Board', value: 'kanban' },
  ],
  sections: [
    {
      id: 'filters',
      items: [
        {
          allLabel: 'Anyone',
          countsAsFilter: true,
          icon: 'assignee',
          id: 'owner',
          kind: 'single',
          label: 'Owner',
          options: [
            { label: 'Marina Costa', value: 'marina' },
            { label: 'Rafael Nunes', value: 'rafael' },
          ],
        },
        {
          allLabel: 'Any tag',
          countsAsFilter: true,
          icon: 'tags',
          id: 'tags',
          kind: 'multi',
          label: 'Tags',
          options: [
            { label: 'Lease', value: 'lease' },
            { label: 'Supplier', value: 'supplier' },
          ],
        },
      ],
      label: 'Filters',
    },
    {
      id: 'organize',
      items: [
        {
          icon: 'density',
          id: 'density',
          kind: 'single',
          label: 'Density',
          options: [
            { label: 'Comfortable', value: 'comfortable' },
            { label: 'Compact', value: 'compact' },
          ],
        },
        {
          icon: 'group',
          id: 'groupBy',
          kind: 'single',
          label: 'Group by',
          options: [
            { label: 'None', value: 'none' },
            { label: 'Folder', value: 'folder' },
          ],
        },
      ],
      label: 'Organize',
    },
  ],
  version: 1,
})

export const viewSettingsArgs = {
  onSavePreference: () => undefined,
  schema: documentSettings,
}

export const inToolbar: Decorator = (Story) => (
  <CollectionToolbar aria-label="Documents" right={<Story />} />
)

export const toolbarParameters = { layout: 'padded' } as const
