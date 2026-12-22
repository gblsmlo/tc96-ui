import type { Meta, StoryObj } from '@storybook/react-vite'
import { RecordDialogContacts1 } from '@tc96/blocks/application/record-dialog/contacts/record-dialog-contacts-1'
import { fn } from 'storybook/test'
import {
  recordDialogContacts1Companies,
  recordDialogContacts1Roles,
} from '../fixtures/record-dialog-contacts-1.ts'

const meta = {
  args: {
    companies: recordDialogContacts1Companies,
    labels: { titleAncestor: 'Contatos' },
    onCreate: fn(),
    onOpenChange: fn(),
    open: true,
    roles: recordDialogContacts1Roles,
  },
  component: RecordDialogContacts1,
  parameters: { layout: 'padded' },
  title: 'Blocks/Application/Record Dialog/Contacts/RecordDialogContacts1',
} satisfies Meta<typeof RecordDialogContacts1>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  name: 'RecordDialogContacts1',
}
