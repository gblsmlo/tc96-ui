import type { Meta, StoryObj } from '@storybook/react-vite'
import { RecordDialogContacts1 as RecordDialogContacts1Block } from '@tc96/blocks/application/record-dialog/contacts/record-dialog-contacts-1'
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
  component: RecordDialogContacts1Block,
  parameters: { layout: 'padded' },
  title: 'Blocks/Application/Record Dialog/Contacts',
} satisfies Meta<typeof RecordDialogContacts1Block>

export default meta

type Story = StoryObj<typeof meta>

export const RecordDialogContacts1: Story = {
  name: 'RecordDialogContacts1',
}
