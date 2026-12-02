import type { Meta, StoryObj } from '@storybook/react-vite'
import { RecordDialog5 } from '@tc96/ui/blocks/application/record-dialog/record-dialog-5'
import { fn } from 'storybook/test'
import { recordDialog5People } from '../../fixtures/record-dialog-5.ts'

const meta = {
  args: {
    note: null,
    onOpenChange: fn(),
    onSave: fn(),
    open: true,
    people: recordDialog5People,
    recordName: 'Helena Duarte',
  },
  component: RecordDialog5,
  parameters: { layout: 'padded' },
  title: 'Blocks/Application/Record Dialog/Notes/RecordDialog5',
} satisfies Meta<typeof RecordDialog5>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  name: 'RecordDialog5',
}
