import type { Meta, StoryObj } from '@storybook/react-vite'
import { RecordGroup1 as RecordGroup1Block } from '@tc96/blocks/records/record-group/record-group-1'
import { fn } from 'storybook/test'
import {
  recordGroupArgs,
  recordGroupArgTypes,
  recordGroupDecorators,
  StatefulRecordGroup,
} from './record-group-story.tsx'
import {
  detailsValue,
  owners,
  activityValue,
  metricsValue,
} from './record-group-values.ts'
import { RecordGroup2 as RecordGroup2Block } from '@tc96/blocks/records/record-group/record-group-2'
import { RecordGroup3 as RecordGroup3Block } from '@tc96/blocks/records/record-group/record-group-3'
import { recordGroup1DetailsSchemaPtBr } from './fixtures/record-group-1-details-schema-ui-texts.ts'
import { recordGroup2ActivitySchemaPtBr } from './fixtures/record-group-2-activity-schema-ui-texts.ts'
import { recordGroup3MetricsSchemaPtBr } from './fixtures/record-group-3-metrics-schema-ui-texts.ts'

const meta = {
  argTypes: recordGroupArgTypes,
  component: RecordGroup1Block,
  decorators: recordGroupDecorators,
  parameters: { layout: 'centered' },
  subcomponents: {
    RecordGroup2: RecordGroup2Block,
    RecordGroup3: RecordGroup3Block,
  },
  title: 'Blocks/Records/Record Group',
} satisfies Meta<typeof RecordGroup1Block>

export default meta

type RecordGroup1Story = StoryObj<typeof RecordGroup1Block>

const recordGroup1Story = {
  args: {
    ...recordGroupArgs,
    schema: recordGroup1DetailsSchemaPtBr,
    value: detailsValue,
  },
  render: (args) => (
    <StatefulRecordGroup args={args} block={RecordGroup1Block} />
  ),
} satisfies RecordGroup1Story

export const RecordGroup1: RecordGroup1Story = {
  ...recordGroup1Story,
  args: { ...recordGroup1Story.args, options: { owner: owners } },
  name: 'RecordGroup1',
}

type RecordGroup2Story = StoryObj<typeof RecordGroup2Block>

const recordGroup2Story = {
  args: {
    ...recordGroupArgs,
    onAdd: fn(),
    onItemAction: fn(),
    onItemOpen: fn(),
    onViewAll: fn(),
    schema: recordGroup2ActivitySchemaPtBr,
    value: activityValue,
  },
  render: (args) => (
    <StatefulRecordGroup args={args} block={RecordGroup2Block} />
  ),
} satisfies RecordGroup2Story

export const RecordGroup2: RecordGroup2Story = {
  ...recordGroup2Story,
  name: 'RecordGroup2',
}

export const RecordGroup3: StoryObj<typeof RecordGroup3Block> = {
  args: {
    ...recordGroupArgs,
    schema: recordGroup3MetricsSchemaPtBr,
    value: metricsValue,
  },
  name: 'RecordGroup3',
  render: (args) => (
    <StatefulRecordGroup args={args} block={RecordGroup3Block} />
  ),
}
