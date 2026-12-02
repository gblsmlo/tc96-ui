import type { Meta, StoryObj } from '@storybook/react-vite'
import { RecordDialog4 } from '@tc96/ui/blocks/application/record-dialog/record-dialog-4'
import { fn } from 'storybook/test'
import {
  recordDialog4Companies,
  recordDialog4Roles,
} from '../../fixtures/record-dialog-4.ts'

const meta = {
  args: {
    companies: recordDialog4Companies,
    labels: { titleAncestor: 'Contatos' },
    onCreate: fn(),
    onOpenChange: fn(),
    open: true,
    roles: recordDialog4Roles,
  },
  component: RecordDialog4,
  parameters: { layout: 'padded' },
  title: 'Blocks/Application/Record Dialog/Contacts/RecordDialog4',
} satisfies Meta<typeof RecordDialog4>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  name: 'RecordDialog4',
}
