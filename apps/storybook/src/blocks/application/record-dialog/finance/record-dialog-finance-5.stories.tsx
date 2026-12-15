import type { Meta, StoryObj } from '@storybook/react-vite'
import { RecordDialogFinance5 } from '@tc96/blocks/application/record-dialog/record-dialog-finance-5'
import { fn } from 'storybook/test'
import { saasClients } from './fixtures/saas.ts'
import {
  financeRecordDialogTimeZone,
  financeRecordDialogToday,
} from './fixtures/shared.ts'

const meta = {
  args: {
    category: 'fintech',
    onCreate: fn(),
    onOpenChange: fn(),
    open: true,
    timeZone: financeRecordDialogTimeZone,
    today: financeRecordDialogToday,
  },
  component: RecordDialogFinance5,
  parameters: { layout: 'padded' },
  tags: ['!autodocs'],
  title: 'Blocks/Application/Record Dialog/Finance/RecordDialogFinance5',
} satisfies Meta<typeof RecordDialogFinance5>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  name: 'RecordDialogFinance5',
}

export const Saas: Story = {
  args: { category: 'saas', options: { clientId: saasClients } },
  name: 'SaaS',
}
