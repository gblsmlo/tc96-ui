import {
  DataGrid,
  DataGridCell,
  DataGridColumnsSubmenu,
  DataGridConditionFilters,
  DataGridDensitySubmenu,
  DataGridExpandToggle,
  DataGridFilterMenu,
  DataGridPagination,
  DataGridSearch,
  DataGridSelectionSummary,
  DataGridSortSubmenu,
} from '@tc96/patterns'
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
  subcomponents: {
    DataGridCell,
    DataGridColumnsSubmenu,
    DataGridConditionFilters,
    DataGridDensitySubmenu,
    DataGridExpandToggle,
    DataGridFilterMenu,
    DataGridPagination,
    DataGridSearch,
    DataGridSelectionSummary,
    DataGridSortSubmenu,
  },
  tags: ['autodocs'],
  title: 'Patterns/DataGrid',
})

export const Default = meta.story()
