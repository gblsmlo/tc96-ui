import type { Meta, StoryObj } from '@storybook/react-native'
import { RecordDialog } from './record-dialog'
import { recordDialogArgs, slowly, TaskDialog } from './record-dialog-fixtures'

const meta = {
  title: 'Patterns/RecordDialog',
  component: RecordDialog,
  args: { ...recordDialogArgs, onSubmit: slowly(true) },
  render: (args) => <TaskDialog {...args} />,
} satisfies Meta<typeof RecordDialog>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}
