import type { Meta, StoryObj } from '@storybook/react-vite'
import { RecordDialogLegal1 as RecordDialogLegal1Block } from '@tc96/blocks/records/record-dialog'
import { fn } from 'storybook/test'
import {
  recordDialogLegal1Actions,
  recordDialogLegal1Clients,
  recordDialogLegal1Contracts,
  recordDialogLegal1Divisions,
  recordDialogLegal1HeldNumber,
  recordDialogLegal1Lawyers,
  recordDialogLegal1MatterPhases,
  recordDialogLegal1Owners,
  recordDialogLegal1Phases,
  recordDialogLegal1Subjects,
  recordDialogLegal1Venues,
} from '../fixtures/record-dialog-legal.ts'
import { recordDialogLegal1Labels } from '@tc96/locales/pt-BR/blocks/records/record-dialog-legal'

const meta = {
  args: {
    labels: recordDialogLegal1Labels,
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
  title: 'Blocks/Records/Record Dialog',
} satisfies Meta<typeof RecordDialogLegal1Block>

export default meta

type Story = StoryObj<typeof meta>

export const RecordDialogLegal1: Story = {
  name: 'RecordDialogLegal1',
}
