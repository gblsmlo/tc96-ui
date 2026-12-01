import type { Meta, StoryObj } from '@storybook/react-vite'
import { legalRecordDialogLookup } from '../fixtures/legal-record-dialog.ts'
import {
  type LegalRecordDialogControls,
  legalRecordDialogOabStates,
} from './legal-record-dialog-controls.ts'
import { ComposedLegalRecordDialog } from './legal-record-dialog-layouts.tsx'

const meta = {
  parameters: { layout: 'padded' },
  tags: ['!autodocs'],
  title: 'Blocks/Application/Record Dialog/Legal/Layouts',
} satisfies Meta

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => <ComposedLegalRecordDialog kind="lawsuit" source="origin" />,
}

export const ManualLawsuit: Story = {
  parameters: {
    docs: {
      description: {
        story:
          'The title and description first, then the process, party and office fields in sections, all filled in by hand. Choose it when nothing has to be looked up.',
      },
    },
  },
  render: () => <ComposedLegalRecordDialog kind="lawsuit" source="manual" />,
}

export const LawsuitByNumber: Story = {
  parameters: {
    docs: {
      description: {
        story:
          'The same sections as the manual form, with the fields filled from the lookup and its sources and parties listed in the body. Choose it when the fields should arrive on their own.',
      },
    },
  },
  render: () => (
    <ComposedLegalRecordDialog
      kind="lawsuit"
      lookup={legalRecordDialogLookup}
      source="number"
    />
  ),
}

export const LawsuitByOab: StoryObj<Pick<LegalRecordDialogControls, 'state'>> =
  {
    args: { state: 'ready' },
    argTypes: {
      state: {
        control: 'select',
        description: 'The structural state of the formation.',
        options: legalRecordDialogOabStates,
      },
    },
    parameters: {
      docs: {
        description: {
          story:
            'A single-choice list of lawyers on the first step, then a table with a checkbox per row on the second. Choose it to bring in several records at once.',
        },
      },
    },
    render: ({ state }) => (
      <ComposedLegalRecordDialog kind="lawsuit" source="oab" state={state} />
    ),
  }

export const Matter: Story = {
  parameters: {
    docs: {
      description: {
        story:
          'A short form with the title, description and office fields, and no number or parties. Choose it when the record has no number yet.',
      },
    },
  },
  render: () => <ComposedLegalRecordDialog kind="matter" />,
}
