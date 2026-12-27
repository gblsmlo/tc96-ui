import type { Meta, StoryObj } from '@storybook/react-native'
import { RecordGroup } from './record-group'
import { TaskGroup } from './record-group-fixtures'

const meta = {
  title: 'Patterns/RecordGroup/Variants',
  component: RecordGroup,
  render: (args) => <TaskGroup {...args} />,
} satisfies Meta<typeof RecordGroup>

export default meta

type Story = StoryObj<typeof meta>

/** For a group that stands apart from the ones around it. */
export const Card: Story = { args: { variant: 'card' } }

/** For a group whose title stays outside the surface. */
export const Inset: Story = { args: { variant: 'inset' } }
