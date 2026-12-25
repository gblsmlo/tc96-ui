import type { Meta, StoryObj } from '@storybook/react-vite'
import { RecordActivity1 as RecordActivity1Block } from '@tc96/blocks/records/record-activity/record-activity-1'
import { fn } from 'storybook/test'
import { recordActivity1PtBr } from '../../../vocabulary/pt-br/blocks/records/record-activity/record-activity-1.ts'
import { events } from './fixtures/record-activity-1.ts'

const meta = {
  component: RecordActivity1Block,
  parameters: { layout: 'padded' },
  title: 'Blocks/Records/Record Activity',
} satisfies Meta<typeof RecordActivity1Block>

export default meta

export const RecordActivity1: StoryObj<typeof RecordActivity1Block> = {
  args: { ...recordActivity1PtBr, events, onRetry: fn() },
  name: 'RecordActivity1',
}
