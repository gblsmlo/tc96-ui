import {
  RecordGroup,
  RecordGroupAction,
  RecordGroupDivider,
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
import { fn } from 'storybook/test'
import preview from '../../../.storybook/preview'
import { RecordGroupCanvas, recordGroupArgs } from './record-group-fixtures'

const meta = preview.meta({
  args: {
    ...recordGroupArgs,
    add: { ...recordGroupArgs.add, onClick: fn() },
  },
  component: RecordGroup,
  decorators: [RecordGroupCanvas],
  subcomponents: {
    RecordGroupAction,
    RecordGroupDivider,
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
