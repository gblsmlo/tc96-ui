import { DataGrid } from '@tc96/patterns'
import preview from '../../../.storybook/preview'
import { metaComponent } from '../../test-utils/meta-component'
import {
  ComposedDataGrid,
  dataGridArgs,
  dataGridArgTypes,
  DataGridCanvas,
  dataGridParameters,
  type DataGridStoryArgs,
  InventoryGrid,
} from './data-grid-fixtures.tsx'

const meta = preview.type<{ args: DataGridStoryArgs }>().meta({
  args: dataGridArgs,
  argTypes: dataGridArgTypes,
  component: metaComponent<DataGridStoryArgs>(DataGrid),
  decorators: [DataGridCanvas],
  parameters: dataGridParameters,
  render: (args) => <ComposedDataGrid {...args} />,
  tags: ['!autodocs'],
  title: 'Patterns/DataGrid/States',
})

/** The rows are on their way; the user already reads the columns. */
export const Loading = meta.story({ args: { loading: true } })

/** There is no row to edit; the message says so. */
export const Empty = meta.story({ args: { empty: true } })

/** One row is marked; the user can act on it or clear the mark. */
export const SelectedRow = meta.story({ args: { selectedRow: true } })

/** The server refused the value of one cell; the user has to correct it. */
export const InvalidCell = meta.story({
  render: () => (
    <InventoryGrid serverErrors={{ 'INV-2:sku': 'O SKU já está em uso.' }} />
  ),
})
