import type { Meta, StoryObj } from '@storybook/react-vite'
import { RecordGroupActivity1 } from '@tc96/ui/blocks/application/record-group/activity/record-group-activity-1'
import { fn } from 'storybook/test'
import {
  activityEntries,
  activityFilters,
  activityLabels,
  activitySortOptions,
} from '../../fixtures/activity.ts'
import { shellDecorators, shellFilter } from '../../fixtures/shell.tsx'

const meta = {
  args: {
    entries: activityEntries,
    filter: shellFilter(activityFilters, activitySortOptions),
    labels: activityLabels,
    onViewAll: fn(),
  },
  component: RecordGroupActivity1,
  decorators: shellDecorators,
  parameters: { layout: 'centered' },
  title: 'Blocks/Application/Record Group/Activity/RecordGroupActivity1',
} satisfies Meta<typeof RecordGroupActivity1>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  name: 'RecordGroupActivity1',
}
