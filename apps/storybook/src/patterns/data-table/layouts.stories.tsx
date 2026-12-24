import { DataTable } from '@tc96/patterns'
import preview from '../../../.storybook/preview'
import { metaComponent } from '../../test-utils/meta-component'
import {
  AccountsTable,
  ComposedDataTable,
  dataTableArgs,
  DataTableCanvas,
  QueueTable,
  RulesTable,
  TasksTable,
  type DataTableStoryArgs,
} from './data-table-fixtures'

const meta = preview.type<{ args: DataTableStoryArgs }>().meta({
  args: dataTableArgs,
  component: metaComponent<DataTableStoryArgs>(DataTable),
  decorators: [DataTableCanvas],
  render: (args) => <ComposedDataTable {...args} />,
  tags: ['!autodocs'],
  title: 'Patterns/DataTable/Layouts',
})

/** For a second line of context under each title. */
export const DescriptionBelowTitle = meta.story({ args: { description: true } })

/** For columns whose total matters more than one row. */
export const FooterWithTotals = meta.story({ args: { footer: true } })

/** For more rows than one page holds. */
export const PaginationBelow = meta.story({ args: { pagination: true } })

/** For rows no action runs on in bulk. */
export const WithoutSelectionColumn = meta.story({ args: { selection: false } })

/** For columns whose content the user needs to widen. */
export const ResizeHandleInHeaders = meta.story({ args: { resizable: true } })

/** For a user who picks the columns to see. */
export const ToolbarAbove = meta.story({ render: () => <TasksTable /> })

/** For rows read by category. */
export const RowsInGroups = meta.story({ render: () => <AccountsTable /> })

/** For categories the user knows by their icon. */
export const IconBeforeGroupLabel = meta.story({
  render: () => <AccountsTable groupIcon />,
})

/** For a total per category, in the column it adds up. */
export const SubtotalsInGroupRows = meta.story({
  render: () => <AccountsTable subtotals />,
})

/** For rows that hold rows of their own. */
export const RowsInATree = meta.story({
  render: () => <QueueTable expanded={{ 'T-1': true }} />,
})

/** For an order the user sets by hand. */
export const HandleBeforeCells = meta.story({ render: () => <RulesTable /> })
