import { DataTable } from '@tc96/patterns'
import preview from '../../../.storybook/preview'
import { metaComponent } from '../../test-utils/meta-component'
import {
  ComposedDataTable,
  dataTableArgs,
  DataTableCanvas,
  LedgerTable,
  type DataTableStoryArgs,
} from './data-table-fixtures'

const meta = preview.type<{ args: DataTableStoryArgs }>().meta({
  args: dataTableArgs,
  component: metaComponent<DataTableStoryArgs>(DataTable),
  decorators: [DataTableCanvas],
  render: (args) => <ComposedDataTable {...args} />,
  tags: ['!autodocs'],
  title: 'Patterns/DataTable/States',
})

/** The rows are on their way; the user already reads the columns. */
export const Loading = meta.story({ args: { loading: true } })

/** The next rows are on their way; the user keeps reading the ones there. */
export const LoadingMore = meta.story({
  render: () => <LedgerTable initialCount={3} loadingMore />,
})

/** There is no row to open; the message says so. */
export const Empty = meta.story({ args: { empty: true } })

/** One row is marked; the user can still open it or clear the mark. */
export const SelectedRow = meta.story({ args: { selectedRow: true } })
