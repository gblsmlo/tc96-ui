import type { Meta, StoryObj } from '@storybook/react-vite'
import { RecordDialogLegal1 as RecordDialogLegal1Block } from '@tc96/blocks/records/record-dialog-legal/record-dialog-legal-1'
import { fn } from 'storybook/test'
import {
  recordDialogLegal1Actions,
  recordDialogLegal1Clients,
  recordDialogLegal1Contracts,
  recordDialogLegal1Divisions,
  recordDialogLegal1HeldNumber,
  recordDialogLegal1Lawyers,
  recordDialogLegal1Lookup,
  recordDialogLegal1MatterPhases,
  recordDialogLegal1OabReady,
  recordDialogLegal1Owners,
  recordDialogLegal1Phases,
  recordDialogLegal1Subjects,
  recordDialogLegal1Venues,
} from '../fixtures/record-dialog-legal.ts'
import { recordDialogLegal1PtBr } from '../../../vocabulary/pt-br/blocks/records/record-dialog-legal/record-dialog-legal-1.ts'

const meta = {
  args: {
    ...recordDialogLegal1PtBr,
    actions: recordDialogLegal1Actions,
    clients: recordDialogLegal1Clients,
    contracts: recordDialogLegal1Contracts,
    currentUserId: 'admin',
    divisions: recordDialogLegal1Divisions,
    heldNumbers: [recordDialogLegal1HeldNumber],
    kind: 'lawsuit',
    lawyers: recordDialogLegal1Lawyers,
    matterPhases: recordDialogLegal1MatterPhases,
    onImport: fn(),
    onOpenChange: fn(),
    onOpenHeld: fn(),
    onSave: fn(),
    onSearch: fn(),
    open: true,
    owners: recordDialogLegal1Owners,
    phases: recordDialogLegal1Phases,
    source: 'origin',
    subjects: recordDialogLegal1Subjects,
    venues: recordDialogLegal1Venues,
  },
  component: RecordDialogLegal1Block,
  parameters: { layout: 'padded' },
  tags: ['!autodocs'],
  title: 'Blocks/Records/Legal',
} satisfies Meta<typeof RecordDialogLegal1Block>

export default meta

type Story = StoryObj<typeof meta>

export const RecordDialogLegal1: Story = {
  name: 'RecordDialogLegal1',
}

export const ManualLawsuit: Story = {
  args: { source: 'manual' },
  name: 'Manual lawsuit',
  tags: ['!dev'],
}

export const LawsuitByNumber: Story = {
  args: { lookup: recordDialogLegal1Lookup, source: 'number' },
  name: 'Lawsuit by number',
  tags: ['!dev'],
}

export const LawsuitByOab: Story = {
  args: { oab: recordDialogLegal1OabReady, source: 'oab' },
  name: 'Lawsuit by OAB',
  tags: ['!dev'],
}

export const Matter: Story = {
  args: { kind: 'matter' },
  tags: ['!dev'],
}
