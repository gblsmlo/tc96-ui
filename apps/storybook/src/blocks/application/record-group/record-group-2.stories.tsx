import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  activityRecordGroupSchema,
  automationRecordGroupSchema,
  documentsRecordGroupSchema,
  financeRecordGroupSchema,
  leadRecordGroupSchema,
  RecordGroup2,
} from '@tc96/ui/blocks/application/record-group/record-group-2'
import { fn } from 'storybook/test'
import {
  recordGroupArgs,
  recordGroupArgTypes,
  recordGroupDecorators,
  statefulRender,
} from './record-group-story.tsx'
import {
  activityValue,
  automationValue,
  documentsValue,
  financeListValue,
  leadListValue,
} from './record-group-values.ts'

const meta = {
  args: {
    ...recordGroupArgs,
    onAdd: fn(),
    onItemAction: fn(),
    onItemOpen: fn(),
    onViewAll: fn(),
    schema: activityRecordGroupSchema,
    value: activityValue,
  },
  argTypes: recordGroupArgTypes,
  component: RecordGroup2,
  decorators: recordGroupDecorators,
  parameters: { layout: 'centered' },
  render: statefulRender(RecordGroup2),
  title: 'Blocks/Application/Record Group/RecordGroup2',
} satisfies Meta<typeof RecordGroup2>

export default meta

type Story = StoryObj<typeof meta>

export const Activity: Story = {}

export const Automation: Story = {
  args: {
    onAdd: undefined,
    onViewAll: undefined,
    schema: automationRecordGroupSchema,
    value: automationValue,
  },
}

export const Documents: Story = {
  args: { schema: documentsRecordGroupSchema, value: documentsValue },
}

export const Finance: Story = {
  args: { schema: financeRecordGroupSchema, value: financeListValue },
}

export const Lead: Story = {
  args: { schema: leadRecordGroupSchema, value: leadListValue },
}
