import type { Meta, StoryObj } from '@storybook/react-vite'
import { RecordDialogDocument2 } from '@tc96/blocks/application/record-dialog/record-dialog-document-2'
import { fn } from 'storybook/test'

const meta = {
  args: {
    onSave: fn(),
    onOpenChange: fn(),
    open: true,
    titleAncestor: 'Helena Duarte',
  },
  component: RecordDialogDocument2,
  parameters: { layout: 'padded' },
  tags: ['!autodocs'],
  title: 'Blocks/Application/Record Dialog/Documents/RecordDialogDocument2',
} satisfies Meta<typeof RecordDialogDocument2>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  name: 'RecordDialogDocument2',
}
