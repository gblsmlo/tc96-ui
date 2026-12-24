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
} from './data-grid-fixtures.tsx'

const meta = preview.type<{ args: DataGridStoryArgs }>().meta({
  args: dataGridArgs,
  argTypes: dataGridArgTypes,
  component: metaComponent<DataGridStoryArgs>(DataGrid),
  decorators: [DataGridCanvas],
  parameters: dataGridParameters,
  render: (args) => <ComposedDataGrid {...args} />,
  tags: ['!autodocs'],
  title: 'Patterns/DataGrid/Sizes',
})

export const Compact = meta.story({ args: { density: 'compact' } })

export const Comfortable = meta.story({ args: { density: 'comfortable' } })
