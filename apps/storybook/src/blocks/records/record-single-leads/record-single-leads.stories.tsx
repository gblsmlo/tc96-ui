import type { Meta, StoryObj } from '@storybook/react-vite'
import { RecordSingleLeads1 as RecordSingleLeads1Block } from '@tc96/blocks/records/record-single-leads/record-single-leads-1'
import { fn } from 'storybook/test'
import {
  recordSingleArgs,
  recordSingleArgTypes,
  recordSingleParameters,
  StatefulRecordSingle,
} from '../shared/record-single/record-single-story.tsx'
import { lead } from './fixtures/record-single-leads-1.ts'
import { recordSingleLeads1SchemasPtBr } from './fixtures/record-single-leads-1-texts.ts'

const meta = {
  component: RecordSingleLeads1Block,
  id: 'blocks-records-leads-single',
  parameters: recordSingleParameters,
  tags: ['!autodocs'],
  title: 'Blocks/Records/Leads',
} satisfies Meta<typeof RecordSingleLeads1Block>

export default meta

export const RecordSingleLeads1: StoryObj<typeof RecordSingleLeads1Block> = {
  args: {
    ...recordSingleArgs,
    ...lead,
    onViewChange: fn(),
    schemas: recordSingleLeads1SchemasPtBr,
  },
  argTypes: recordSingleArgTypes,
  name: 'RecordSingleLeads1',
  render: (args) => (
    <StatefulRecordSingle args={args} block={RecordSingleLeads1Block} />
  ),
}
