import type { Meta, StoryObj } from '@storybook/react-vite'
import { Collection } from '@tc96/patterns'
import { metaComponent } from '../../test-utils/meta-component'
import {
  CollectionCanvas,
  EntriesCollection,
  entries,
  entryCatalogs,
  layoutsParts,
  layoutsView,
} from './collection-fixtures'

const meta = {
  component: metaComponent(Collection),
  decorators: [CollectionCanvas],
  parameters: {
    controls: { disable: true },
    docs: { source: { inlineLimit: 700 } },
    layout: 'padded',
  },
  tags: ['!autodocs'],
  title: 'Patterns/Collection/Layouts',
} satisfies Meta<typeof EntriesCollection>

export default meta

type Story = StoryObj<typeof meta>

/** The same records as a spreadsheet, with in-place editing. */
export const DataGrid: Story = {
  render: () => <EntriesCollection layout="datagrid" />,
}

/** Records as rows, with the list header and the fields of the visible columns. */
export const List: Story = {
  render: () => <EntriesCollection layout="list" />,
}

/** When each record is a card in a grid rather than a table row. */
export const Gallery: Story = {
  render: () => (
    <Collection
      locale="pt-BR"
      catalogs={entryCatalogs}
      defaultState={{ layout: 'gallery' }}
      definition={layoutsView}
      parts={layoutsParts}
      records={entries}
    />
  ),
}

/** Records as cards in columns of the active grouping. */
export const Kanban: Story = {
  render: () => <EntriesCollection layout="kanban" />,
}

/** Records placed by their due date on the calendar. */
export const Calendar: Story = {
  render: () => <EntriesCollection layout="calendar" />,
}
