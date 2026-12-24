import { DataTable } from '@tc96/patterns'
import preview from '../../../.storybook/preview'
import { metaComponent } from '../../test-utils/meta-component'
import {
  dataTableArgs,
  DataTableCanvas,
  QueueTable,
  type DataTableStoryArgs,
} from './data-table-fixtures'

const meta = preview.type<{ args: DataTableStoryArgs }>().meta({
  args: dataTableArgs,
  component: metaComponent<DataTableStoryArgs>(DataTable),
  decorators: [DataTableCanvas],
  tags: ['!autodocs'],
  title: 'Patterns/DataTable/Layouts',
})

/** For rows that hold rows of their own. */
export const Tree = meta.story({
  render: () => <QueueTable expanded={{ 'T-1': true }} />,
})
