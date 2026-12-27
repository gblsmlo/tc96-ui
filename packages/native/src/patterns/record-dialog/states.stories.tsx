import type { Meta, StoryObj } from '@storybook/react-native'
import { RecordDialog } from './record-dialog'
import { recordDialogArgs, slowly, TaskDialog } from './record-dialog-fixtures'

const meta = {
  title: 'Patterns/RecordDialog/States',
  component: RecordDialog,
  args: { ...recordDialogArgs, onSubmit: slowly(true) },
  render: (args) => <TaskDialog {...args} />,
} satisfies Meta<typeof RecordDialog>

export default meta

type Story = StoryObj<typeof meta>

/** The save failed; the dialog stays open with the reason and the typed values. */
export const Failed: Story = {
  args: {
    errorMessage: 'The task was not saved. Try again.',
    onSubmit: slowly(false),
  },
}

/** The person creates one record after another; an accepted save keeps the dialog open. */
export const StaysOpen: Story = { args: { keepOpenOnSuccess: true } }
