import type { Meta, StoryObj } from '@storybook/react-vite'
import { fn } from 'storybook/test'
import {
  type FinanceRecordDialogControls,
  financeRecordDialogControlArgs,
  financeRecordDialogControlArgTypes,
} from './finance-record-dialog-controls.ts'
import { ComposedFinanceRecordDialog } from './finance-record-dialog-layouts.tsx'

const meta = {
  args: {
    ...financeRecordDialogControlArgs,
    onPreview: fn(),
    onSave: fn(),
  },
  argTypes: financeRecordDialogControlArgTypes,
  parameters: { layout: 'padded' },
  render: (args) => <ComposedFinanceRecordDialog {...args} />,
  tags: ['!autodocs'],
  title: 'Blocks/Application/Record Dialog/Finance/Playground',
} satisfies Meta<
  FinanceRecordDialogControls & {
    onPreview: () => void
    onSave: () => void
  }
>

export default meta

type Story = StoryObj<typeof meta>

export const Playground: Story = {}
