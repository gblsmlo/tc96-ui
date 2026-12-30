import type { Meta, StoryObj } from '@storybook/react-vite'
import { RecordSingleContract1 as RecordSingleContract1Block } from '@tc96/blocks/records/record-single'
import { fn } from 'storybook/test'
import { recordActivityStory } from '../shared/record-single/record-activity-story.ts'
import {
  recordSingleArgs,
  recordSingleArgTypes,
  recordSingleParameters,
  StatefulRecordSingle,
} from '../shared/record-single/record-single-story.tsx'
import {
  contract,
  contractActivities,
  contractActivitySeenAt,
} from './fixtures/record-single-contract-1.ts'
import {
  recordSingleContract1Labels,
  recordSingleContract1SchemasPtBr,
} from './fixtures/record-single-contract-1-texts.ts'

const meta = {
  component: RecordSingleContract1Block,
  parameters: recordSingleParameters,
  tags: ['!autodocs'],
  title: 'Blocks/Records/Record Single',
} satisfies Meta<typeof RecordSingleContract1Block>

export default meta

const record = 'contract'

export const RecordSingleContract1: StoryObj<
  typeof RecordSingleContract1Block
> = {
  ...recordActivityStory(record, {
    entries: contractActivities,
    seenAt: contractActivitySeenAt,
  }),
  args: {
    ...recordSingleArgs,
    ...contract,
    labels: recordSingleContract1Labels,
    onItemAction: fn(),
    onMoreAction: fn(),
    onTitleChange: fn(),
    schemas: recordSingleContract1SchemasPtBr,
  },
  argTypes: { ...recordSingleArgTypes, moreActions: { control: false } },
  name: 'RecordSingleContract1',
  render: (args) => (
    <StatefulRecordSingle
      args={args}
      block={RecordSingleContract1Block}
      record={record}
    />
  ),
}
