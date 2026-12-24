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
  QueueGrid,
} from './data-grid-fixtures.tsx'

const meta = preview.type<{ args: DataGridStoryArgs }>().meta({
  args: dataGridArgs,
  argTypes: dataGridArgTypes,
  component: metaComponent<DataGridStoryArgs>(DataGrid),
  decorators: [DataGridCanvas],
  parameters: dataGridParameters,
  render: (args) => <ComposedDataGrid {...args} />,
  tags: ['!autodocs'],
  title: 'Patterns/DataGrid/Layouts',
})

/** For rows that hold rows of their own. */
export const Tree = meta.story({
  render: () => <QueueGrid expanded={{ 'T-1': true }} />,
})
