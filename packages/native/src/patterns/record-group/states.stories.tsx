import type { Meta, StoryObj } from '@storybook/react-native'
import { RecordGroup } from './record-group'
import { TaskGroup } from './record-group-fixtures'

const meta = {
  title: 'Patterns/RecordGroup/States',
  component: RecordGroup,
  render: (args) => <TaskGroup {...args} />,
} satisfies Meta<typeof RecordGroup>

export default meta

type Story = StoryObj<typeof meta>

/** The rows are hidden; the person opens the group. */
export const Closed: Story = { args: { defaultOpen: false } }

/** The values are on their way; the labels already show. */
export const Loading: Story = {
  args: { loading: true, loadingLabel: 'Loading properties' },
}

/** There are no rows; the group starts closed and says so when it opens. */
export const EmptyGroup: Story = {
  args: { children: null, empty: true, emptyLabel: 'No properties yet.' },
}

/** The rows did not load. */
export const ErrorMessage: Story = {
  args: { children: null, error: 'The properties did not load.' },
}
