import {
  RecordGroup,
  RecordGroupAction,
  RecordGroupActionMenu,
  RecordGroupFilter,
  RecordGroupItem,
  RecordGroupLink,
  RecordGroupMetric,
  RecordGroupMetrics,
  RecordGroupRow,
  RecordGroupSubgroup,
  RecordGroupView,
  RecordStatusBadge,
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
    RecordGroupFilter,
    RecordGroupItem,
    RecordGroupLink,
    RecordGroupMetric,
    RecordGroupMetrics,
    RecordGroupRow,
    RecordGroupSubgroup,
    RecordGroupView,
    RecordStatusBadge,
  },
  tags: ['autodocs'],
  title: 'Patterns/RecordGroup',
})

export const Default = meta.story()
