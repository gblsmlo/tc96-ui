import { Table } from '@tc96/primitives/table'
import preview from '../../../.storybook/preview'
import {
  NarrowScrollRegion,
  ProjectsInCardFrame,
  ProjectsTable,
  RowHeaderTable,
  TableCanvas,
} from './table-fixtures.tsx'

const meta = preview.meta({
  title: 'Primitives/Table/Layouts',
  component: Table,
  tags: ['!autodocs'],
  decorators: [TableCanvas],
  render: (args) => <ProjectsTable {...args} />,
})

/** When the columns add up to a figure. */
export const TotalInFooter = meta.story({
  render: (args) => <ProjectsTable {...args} footer />,
})

/** When the user acts on several rows at once. */
export const SelectionColumn = meta.story({
  render: (args) => <ProjectsTable {...args} selection />,
})

/** When each row is about one named thing. */
export const RowHeaders = meta.story({ render: () => <RowHeaderTable /> })

/** When the table is the body of a card with its own frame. */
export const InCardFrame = meta.story({
  render: (args) => <ProjectsInCardFrame {...args} />,
})

/** When the columns do not fit, and the keyboard has to reach the scroll. */
export const NarrowScrollingRegion = meta.story({
  render: (args) => <NarrowScrollRegion {...args} />,
})
