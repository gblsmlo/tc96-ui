import type { Meta, StoryObj } from '@storybook/react-vite'
import { RecordDialog3 } from '@tc96/ui/blocks/application/record-dialog/record-dialog-3'
import { fn } from 'storybook/test'
import { recordDialog3People } from '../../fixtures/record-dialog-3.ts'

const meta = {
  args: {
    labels: { titleAncestor: 'Leads' },
    onCreate: fn(),
    onOpenChange: fn(),
    open: true,
    people: recordDialog3People,
  },
  component: RecordDialog3,
  parameters: { layout: 'padded' },
  title: 'Blocks/Application/Record Dialog/Leads/RecordDialog3',
} satisfies Meta<typeof RecordDialog3>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  name: 'RecordDialog3',
}
