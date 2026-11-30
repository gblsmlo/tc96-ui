import type { Meta, StoryObj } from '@storybook/react-vite'
import { fn } from 'storybook/test'
import {
  legalRecordDialogLookup,
  legalRecordDialogOabReady,
} from '../fixtures/legal-record-dialog.ts'
import {
  type LegalRecordDialogControls,
  legalRecordDialogControlArgs,
  legalRecordDialogControlArgTypes,
} from './legal-record-dialog-controls.ts'
import { ComposedLegalRecordDialog } from './legal-record-dialog-layouts.tsx'

const meta = {
  args: {
    ...legalRecordDialogControlArgs,
    onImport: fn(),
    onOpenHeld: fn(),
    onSave: fn(),
    onSearch: fn(),
  },
  argTypes: legalRecordDialogControlArgTypes,
  parameters: { layout: 'padded' },
  render: (args) => (
    <ComposedLegalRecordDialog
      {...args}
      lookup={legalRecordDialogLookup}
      oab={legalRecordDialogOabReady}
    />
  ),
  tags: ['!autodocs'],
  title: 'Blocks/Application/Record Dialog/Legal/Playground',
} satisfies Meta<
  LegalRecordDialogControls & {
    onImport: () => void
    onOpenHeld: () => void
    onSave: () => void
    onSearch: () => void
  }
>

export default meta

type Story = StoryObj<typeof meta>

export const Playground: Story = {}
