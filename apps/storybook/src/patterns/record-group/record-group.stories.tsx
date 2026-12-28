import {
  RecordGroup,
  RecordGroupAction,
  RecordGroupActionMenu,
  RecordGroupCollapsibleItem,
  RecordGroupFilter,
  RecordGroupItem,
  RecordGroupMetric,
  RecordGroupMetrics,
  RecordGroupRow,
  RecordGroupSubgroup,
  RecordGroupView,
} from '@tc96/patterns'
import preview from '../../../.storybook/preview'
import { RecordGroupCanvas, recordGroupArgs } from './record-group-fixtures'

const meta = preview.meta({
  args: recordGroupArgs,
  component: RecordGroup,
  decorators: [RecordGroupCanvas],
  subcomponents: {
    RecordGroupAction,
    RecordGroupActionMenu,
    RecordGroupCollapsibleItem,
    RecordGroupFilter,
    RecordGroupItem,
    RecordGroupMetric,
    RecordGroupMetrics,
    RecordGroupRow,
    RecordGroupSubgroup,
    RecordGroupView,
  },
  tags: ['autodocs'],
  title: 'Patterns/RecordGroup',
})

export const Default = meta.story()
