import { Table } from '@tc96/primitives/table'
import preview from '../../../.storybook/preview'
import { ProjectsTable, TableCanvas } from './table-fixtures.tsx'

const meta = preview.meta({
  title: 'Primitives/Table/States',
  component: Table,
  tags: ['!autodocs'],
  decorators: [TableCanvas],
  render: (args) => <ProjectsTable {...args} />,
})

/** The user can still read the columns; there is nothing to act on. */
export const Empty = meta.story({
  render: (args) => <ProjectsTable {...args} empty />,
})

/** The user can still pick other rows or clear this one. */
export const SelectedRow = meta.story({
  render: (args) => <ProjectsTable {...args} selectedRow selection />,
})

/** The selected row stands out on the card surface as well. */
export const CardSelectedRow = meta.story({
  args: { variant: 'card' },
  render: (args) => <ProjectsTable {...args} selectedRow />,
})
