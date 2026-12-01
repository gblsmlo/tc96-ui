import type { Meta, StoryObj } from '@storybook/react-vite'
import { fn } from 'storybook/test'
import { legalRecordDialogControlArgs } from './legal-record-dialog-controls.ts'
import { ComposedLegalRecordDialog } from './legal-record-dialog-layouts.tsx'

const meta = {
  args: {
    ...legalRecordDialogControlArgs,
    onImport: fn(),
    onOpenHeld: fn(),
    onSave: fn(),
    onSearch: fn(),
  },
  parameters: {
    docs: { story: { iframeHeight: '640px', inline: false } },
    layout: 'padded',
  },
  render: (args) => <ComposedLegalRecordDialog {...args} />,
  tags: ['!autodocs', '!dev'],
  title: 'Blocks/Application/Record Dialog/Legal/API Reference',
} satisfies Meta<typeof ComposedLegalRecordDialog>

export default meta

type Story = StoryObj<typeof meta>

export const Anatomy: Story = {}
