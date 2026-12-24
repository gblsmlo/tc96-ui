import {
  DataTable,
  DataTableCell,
  DataTableColumnsSubmenu,
  DataTableDescription,
  DataTableExpandToggle,
  DataTableTitle,
  DataTableTitleCell,
} from '@tc96/patterns'
import preview from '../../../.storybook/preview'
import { metaComponent } from '../../test-utils/meta-component'
import {
  ComposedDataTable,
  dataTableArgs,
  dataTableArgTypes,
  DataTableCanvas,
  type DataTableStoryArgs,
} from './data-table-fixtures'

const meta = preview.type<{ args: DataTableStoryArgs }>().meta({
  args: dataTableArgs,
  argTypes: dataTableArgTypes,
  component: metaComponent<DataTableStoryArgs>(DataTable),
  decorators: [DataTableCanvas],
  parameters: {
    controls: { exclude: ['empty', 'loading', 'selectedRow'] },
  },
  render: (args) => <ComposedDataTable {...args} />,
  subcomponents: {
    DataTableCell,
    DataTableColumnsSubmenu,
    DataTableDescription,
    DataTableExpandToggle,
    DataTableTitle,
    DataTableTitleCell,
  },
  tags: ['autodocs'],
  title: 'Patterns/DataTable',
})

export const Default = meta.story()
