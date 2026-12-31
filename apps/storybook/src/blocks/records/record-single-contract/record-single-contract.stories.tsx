import { recordSingleContract1Labels } from '@tc96/locales/pt-BR/blocks/records/record-single-contract'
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
import { recordSingleContract1Schemas } from '@tc96/blocks/records/record-single-contract/record-single-contract-1'
import { withTexts } from '@tc96/core/texts'
import { recordSingleContract1Texts } from '@tc96/locales/pt-BR/blocks/records/record-single-contract'
import { inReais } from '../../../config/in-reais.ts'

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
    schemas: inReais(
      withTexts(recordSingleContract1Schemas, recordSingleContract1Texts),
    ),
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
