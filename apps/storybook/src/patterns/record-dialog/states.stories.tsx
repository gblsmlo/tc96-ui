import type { Meta, StoryObj } from '@storybook/react-vite'
import { recordDialogControlArgs } from './record-dialog-controls.ts'
import { ComposedRecordDialog } from './record-dialog-playground.tsx'

const meta = {
  parameters: { controls: { disable: true } },
  tags: ['!autodocs'],
  title: 'Patterns/RecordDialog/States',
} satisfies Meta

export default meta

type Story = StoryObj<typeof meta>

export const Disabled: Story = {
  render: () => (
    <ComposedRecordDialog {...recordDialogControlArgs} submitDisabled />
  ),
}

export const ErrorMessage: Story = {
  name: 'Error',
  render: () => (
    <ComposedRecordDialog
      {...recordDialogControlArgs}
      errorMessage="Could not create the project."
    />
  ),
}
