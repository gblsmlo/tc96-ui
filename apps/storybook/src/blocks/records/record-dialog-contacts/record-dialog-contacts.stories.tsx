import type { Meta, StoryObj } from '@storybook/react-vite'
import { RecordDialogContacts1 as RecordDialogContacts1Block } from '@tc96/blocks/records/record-dialog-contacts/record-dialog-contacts-1'
import { fn } from 'storybook/test'
import {
  recordDialogContacts1Companies,
  recordDialogContacts1Roles,
} from '../fixtures/record-dialog-contacts-1.ts'
import { recordDialogContacts1PtBr } from './fixtures/record-dialog-contacts-1-texts.ts'

const meta = {
  args: {
    ...recordDialogContacts1PtBr,
    companies: recordDialogContacts1Companies,
    labels: { ...recordDialogContacts1PtBr.labels, titleAncestor: 'Contatos' },
    onCreate: fn(),
    onOpenChange: fn(),
    open: true,
    roles: recordDialogContacts1Roles,
  },
  component: RecordDialogContacts1Block,
  id: 'blocks-records-contacts-dialog',
  parameters: { layout: 'padded' },
  tags: ['!autodocs'],
  title: 'Blocks/Records/Contacts',
} satisfies Meta<typeof RecordDialogContacts1Block>

export default meta

type Story = StoryObj<typeof meta>

export const RecordDialogContacts1: Story = {
  name: 'RecordDialogContacts1',
}
