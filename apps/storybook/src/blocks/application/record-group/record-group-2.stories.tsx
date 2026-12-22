import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  recordGroup2ActivitySchema,
  recordGroup2AutomationSchema,
  recordGroup2DocumentsSchema,
  recordGroup2FinanceSchema,
  recordGroup2LeadSchema,
  RecordGroup2,
} from '@tc96/blocks/application/record-group/record-group-2'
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
    schema: recordGroup2ActivitySchema,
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
    schema: recordGroup2AutomationSchema,
    value: automationValue,
  },
}

export const Documents: Story = {
  args: { schema: recordGroup2DocumentsSchema, value: documentsValue },
}

export const Finance: Story = {
  args: { schema: recordGroup2FinanceSchema, value: financeListValue },
}

export const Lead: Story = {
  args: { schema: recordGroup2LeadSchema, value: leadListValue },
}
