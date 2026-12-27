import type { Meta, StoryObj } from '@storybook/react-native'
import { RecordGroup } from './record-group'
import { addAction, TaskGroup } from './record-group-fixtures'

const meta = {
  title: 'Patterns/RecordGroup/Layouts',
  component: RecordGroup,
  render: (args) => <TaskGroup {...args} />,
} satisfies Meta<typeof RecordGroup>

export default meta

type Story = StoryObj<typeof meta>

/** When the group has a command and a number of rows. */
export const WithActionAndCount: Story = {
  args: { actions: addAction, count: 3 },
}

/** When the values read better on the end of the row. */
export const ValuesAtTheEnd: Story = {
  render: (args) => <TaskGroup {...args} align="between" />,
}

/** When the group must stay open: the title is a heading. */
export const AlwaysOpen: Story = { args: { collapsible: false } }
