import type { Meta, StoryObj } from '@storybook/react-vite'
import { RecordDialogContacts1 as RecordDialogContacts1Block } from '@tc96/blocks/records/record-dialog'
import { fn } from 'storybook/test'
import { useRecordDialogContacts1Options } from '../fixtures/record-dialog-contacts-1.ts'
import { recordDialogContacts1PtBr } from './fixtures/record-dialog-contacts-1-texts.ts'

const meta = {
  args: {
    ...recordDialogContacts1PtBr,
    onCreate: fn(),
    onOpenChange: fn(),
    open: true,
  },
  component: RecordDialogContacts1Block,
  parameters: { layout: 'padded' },
  tags: ['!autodocs'],
  title: 'Blocks/Records/Record Dialog',
} satisfies Meta<typeof RecordDialogContacts1Block>

export default meta

type Story = StoryObj<typeof meta>

export const RecordDialogContacts1: Story = {
  name: 'RecordDialogContacts1',
  render: function Render(args) {
    return (
      <RecordDialogContacts1Block
        {...args}
        {...useRecordDialogContacts1Options()}
      />
    )
  },
}
