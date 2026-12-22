import { Table } from '@tc96/primitives/table'
import preview from '../../../.storybook/preview'
import { ProjectsTable, TableCanvas } from './table-fixtures.tsx'

const meta = preview.meta({
  title: 'Primitives/Table/Variants',
  component: Table,
  tags: ['!autodocs'],
  decorators: [TableCanvas],
  render: (args) => <ProjectsTable {...args} />,
})

/** When each row reads as part of a card, as inside a `CardFrame`. */
export const Card = meta.story({ args: { variant: 'card' } })
