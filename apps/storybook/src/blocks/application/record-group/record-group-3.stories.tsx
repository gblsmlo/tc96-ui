import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  metricsRecordGroupSchema,
  RecordGroup3,
} from '@tc96/ui/blocks/application/record-group/record-group-3'
import {
  recordGroupArgs,
  recordGroupArgTypes,
  recordGroupDecorators,
  statefulRender,
} from './record-group-story.tsx'
import { metricsValue } from './record-group-values.ts'

const meta = {
  args: {
    ...recordGroupArgs,
    schema: metricsRecordGroupSchema,
    value: metricsValue,
  },
  argTypes: recordGroupArgTypes,
  component: RecordGroup3,
  decorators: recordGroupDecorators,
  parameters: { layout: 'centered' },
  render: statefulRender(RecordGroup3),
  title: 'Blocks/Application/Record Group/RecordGroup3',
} satisfies Meta<typeof RecordGroup3>

export default meta

type Story = StoryObj<typeof meta>

export const Metrics: Story = {}
