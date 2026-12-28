import type { Meta, StoryObj } from '@storybook/react-native'
import { RecordGroup } from './record-group'
import { TaskGroup } from './record-group-fixtures'

const meta = {
  title: 'Patterns/RecordGroup',
  component: RecordGroup,
  render: (args) => <TaskGroup {...args} />,
} satisfies Meta<typeof RecordGroup>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}
