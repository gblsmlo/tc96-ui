import { DataTable } from '@tc96/patterns'
import preview from '../../../.storybook/preview'
import { metaComponent } from '../../test-utils/meta-component'
import {
  ComposedDataTable,
  dataTableArgs,
  DataTableCanvas,
  type DataTableStoryArgs,
} from './data-table-fixtures'

const meta = preview.type<{ args: DataTableStoryArgs }>().meta({
  args: dataTableArgs,
  component: metaComponent<DataTableStoryArgs>(DataTable),
  decorators: [DataTableCanvas],
  render: (args) => <ComposedDataTable {...args} />,
  tags: ['!autodocs'],
  title: 'Patterns/DataTable/Variants',
})

/** For a table inside a card or panel that already draws a frame. */
export const Borderless = meta.story({ args: { bordered: false } })
