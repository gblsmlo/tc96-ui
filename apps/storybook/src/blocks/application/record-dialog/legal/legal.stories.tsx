import type { Meta, StoryObj } from '@storybook/react-vite'
import { LegalRecordDialog } from '@tc96/ui/blocks/application/record-dialog/legal'
import { fn } from 'storybook/test'
import {
  legalRecordDialogActions,
  legalRecordDialogClients,
  legalRecordDialogContracts,
  legalRecordDialogDivisions,
  legalRecordDialogHeldNumber,
  legalRecordDialogLawyers,
  legalRecordDialogLookup,
  legalRecordDialogMatterPhases,
  legalRecordDialogOabReady,
  legalRecordDialogOwners,
  legalRecordDialogPhases,
  legalRecordDialogSubjects,
  legalRecordDialogVenues,
} from '../fixtures/legal-record-dialog.ts'

const meta = {
  args: {
    actions: legalRecordDialogActions,
    clients: legalRecordDialogClients,
    contracts: legalRecordDialogContracts,
    context: 'matters',
    currentUserId: 'admin',
    divisions: legalRecordDialogDivisions,
    heldNumbers: [legalRecordDialogHeldNumber],
    kind: 'lawsuit',
    lawyers: legalRecordDialogLawyers,
    matterPhases: legalRecordDialogMatterPhases,
    onImport: fn(),
    onOpenChange: fn(),
    onOpenHeld: fn(),
    onSave: fn(),
    onSearch: fn(),
    open: true,
    owners: legalRecordDialogOwners,
    phases: legalRecordDialogPhases,
    source: 'origin',
    subjects: legalRecordDialogSubjects,
    venues: legalRecordDialogVenues,
  },
  component: LegalRecordDialog,
  parameters: { layout: 'padded' },
  title: 'Blocks/Application/Record Dialog/Legal',
} satisfies Meta<typeof LegalRecordDialog>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  name: 'Legal',
}

export const ManualLawsuit: Story = {
  args: { source: 'manual' },
  name: 'Manual lawsuit',
}

export const LawsuitByNumber: Story = {
  args: { lookup: legalRecordDialogLookup, source: 'number' },
  name: 'Lawsuit by number',
}

export const LawsuitByOab: Story = {
  args: { oab: legalRecordDialogOabReady, source: 'oab' },
  name: 'Lawsuit by OAB',
}

export const Matter: Story = {
  args: { kind: 'matter' },
}
