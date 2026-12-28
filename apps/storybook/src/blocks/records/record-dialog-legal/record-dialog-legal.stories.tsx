import type { Meta, StoryObj } from '@storybook/react-vite'
import { RecordDialogLegal1 as RecordDialogLegal1Block } from '@tc96/blocks/records/record-dialog-legal/record-dialog-legal-1'
import { RecordDialogLegal2 as RecordDialogLegal2Block } from '@tc96/blocks/records/record-dialog-legal/record-dialog-legal-2'
import { useState } from 'react'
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
  recordDialogLegal2CountOf,
  recordDialogLegal2Kinds,
  recordDialogLegal2Lawsuits,
  recordDialogLegal2Publications,
} from '../fixtures/record-dialog-legal.ts'
import { recordDialogLegal1PtBr } from './fixtures/record-dialog-legal-1-texts.ts'
import { recordDialogLegal2PtBr } from './fixtures/record-dialog-legal-2-texts.ts'

const meta = {
  component: RecordDialogLegal1Block,
  id: 'blocks-records-legal-dialog',
  parameters: { layout: 'padded' },
  subcomponents: { RecordDialogLegal2: RecordDialogLegal2Block },
  tags: ['!autodocs'],
  title: 'Blocks/Records/Legal',
} satisfies Meta<typeof RecordDialogLegal1Block>

export default meta

export const RecordDialogLegal1: StoryObj<typeof RecordDialogLegal1Block> = {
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
  name: 'RecordDialogLegal1',
}

export const RecordDialogLegal2: StoryObj<typeof RecordDialogLegal2Block> = {
  args: {
    ...recordDialogLegal2PtBr,
    currentUserId: 'admin',
    kinds: recordDialogLegal2Kinds,
    lawsuits: recordDialogLegal2Lawsuits,
    locale: 'pt-BR',
    onCountRequest: fn(),
    onCreate: fn(),
    onOpenChange: fn(),
    onPublicationOpen: fn(),
    open: true,
    owners: recordDialogLegal1Owners,
    publications: recordDialogLegal2Publications,
    today: '2026-12-28',
  },
  name: 'RecordDialogLegal2',
  render: function Render(args) {
    const [count, setCount] = useState(args.count)
    return (
      <RecordDialogLegal2Block
        {...args}
        count={count}
        onCountRequest={(request) => {
          args.onCountRequest(request)
          setCount(recordDialogLegal2CountOf(request))
        }}
      />
    )
  },
}
