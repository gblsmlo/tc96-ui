import type { Meta, StoryObj } from '@storybook/react-native'
import { RecordStatusList } from './status-list'
import { ImportList, importArgs } from './status-list-fixtures'

const meta = {
  title: 'Patterns/RecordStatusList',
  component: RecordStatusList,
  args: importArgs,
  render: (args) => <ImportList {...args} />,
} satisfies Meta<typeof RecordStatusList>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}
