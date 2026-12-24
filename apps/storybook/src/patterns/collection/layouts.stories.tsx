import { Collection } from '@tc96/patterns'
import preview from '../../../.storybook/preview'
import { metaComponent } from '../../test-utils/meta-component'
import {
  CollectionCanvas,
  entries,
  entryCatalogs,
  layoutsParts,
  layoutsView,
} from './collection-fixtures'
import { EntriesCollection } from './fixtures/entries'
import { SubRecordTasks } from './fixtures/sub-record-tasks'

const meta = preview.meta({
  component: metaComponent<object>(Collection),
  decorators: [CollectionCanvas],
  parameters: { controls: { disable: true }, layout: 'padded' },
  tags: ['!autodocs'],
  title: 'Patterns/Collection/Layouts',
})

/** The same records as a spreadsheet, with in-place editing. */
export const DataGrid = meta.story({
  render: () => <EntriesCollection layout="datagrid" />,
})

/** Records as rows, with the list header and the fields of the visible columns. */
export const List = meta.story({
  render: () => <EntriesCollection layout="list" />,
})

/** Records as cards in a grid. */
export const Gallery = meta.story({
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
})

/** Records as cards in columns of the active grouping. */
export const Kanban = meta.story({
  render: () => <EntriesCollection layout="kanban" />,
})

/** Records placed by their due date on the calendar. */
export const Calendar = meta.story({
  render: () => <EntriesCollection layout="calendar" />,
})

/** Records with their sub-records in rows under them, for a definition with `subRecords`. */
export const Tree = meta.story({
  render: () => <SubRecordTasks defaultState={{ expandedIds: ['t1'] }} />,
})
