import type { Meta, StoryObj } from '@storybook/react-vite'
import { RecordSummary1 as RecordSummary1Block } from '@tc96/blocks/records/record-summary/record-summary-1'
import { recordSummary1PtBr } from '../../../vocabulary/pt-br/blocks/records/record-summary/record-summary-1.ts'
import { facts } from './fixtures/record-summary-1.ts'

const meta = {
  component: RecordSummary1Block,
  parameters: { layout: 'padded' },
  title: 'Blocks/Records/Record Summary',
} satisfies Meta<typeof RecordSummary1Block>

export default meta

export const RecordSummary1: StoryObj<typeof RecordSummary1Block> = {
  args: {
    facts,
  },
  name: 'RecordSummary1',
  render: (args) => <RecordSummary1Block {...recordSummary1PtBr} {...args} />,
}
