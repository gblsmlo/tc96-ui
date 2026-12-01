import type { Meta, StoryObj } from '@storybook/react-vite'
import { fn } from 'storybook/test'
import { financeRecordDialogControlArgs } from './finance-record-dialog-controls.ts'
import { ComposedFinanceRecordDialog } from './finance-record-dialog-layouts.tsx'

const meta = {
  args: {
    ...financeRecordDialogControlArgs,
    onPreview: fn(),
    onSave: fn(),
  },
  parameters: {
    docs: { story: { iframeHeight: '640px', inline: false } },
    layout: 'padded',
  },
  render: (args) => <ComposedFinanceRecordDialog {...args} />,
  tags: ['!autodocs', '!dev'],
  title: 'Blocks/Application/Record Dialog/Finance/API Reference',
} satisfies Meta<typeof ComposedFinanceRecordDialog>

export default meta

type Story = StoryObj<typeof meta>

export const Anatomy: Story = {}
