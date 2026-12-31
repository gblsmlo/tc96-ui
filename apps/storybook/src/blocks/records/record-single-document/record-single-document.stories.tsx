import { recordSingleDocument1Labels } from '@tc96/locales/pt-BR/blocks/records/record-single-document'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { RecordSingleDocument1 as RecordSingleDocument1Block } from '@tc96/blocks/records/record-single'
import { fn } from 'storybook/test'
import { recordActivityStory } from '../shared/record-single/record-activity-story.ts'
import {
  recordSingleArgs,
  recordSingleArgTypes,
  recordSingleParameters,
  StatefulRecordSingle,
} from '../shared/record-single/record-single-story.tsx'
import {
  note,
  noteActivities,
  noteActivitySeenAt,
} from './fixtures/record-single-document-1.ts'
import { recordSingleDocument1Schemas } from '@tc96/blocks/records/record-single-document/record-single-document-1'
import { withTexts } from '@tc96/core/texts'
import { recordSingleDocument1Texts } from '@tc96/locales/pt-BR/blocks/records/record-single-document'

const meta = {
  component: RecordSingleDocument1Block,
  parameters: recordSingleParameters,
  tags: ['!autodocs'],
  title: 'Blocks/Records/Record Single',
} satisfies Meta<typeof RecordSingleDocument1Block>

export default meta

const record = 'note'

export const RecordSingleDocument1: StoryObj<
  typeof RecordSingleDocument1Block
> = {
  ...recordActivityStory(record, {
    entries: noteActivities,
    seenAt: noteActivitySeenAt,
  }),
  args: {
    ...recordSingleArgs,
    ...note,
    labels: recordSingleDocument1Labels,
    onMoreAction: fn(),
    onTitleChange: fn(),
    schemas: withTexts(
      recordSingleDocument1Schemas,
      recordSingleDocument1Texts,
    ),
  },
  argTypes: {
    ...recordSingleArgTypes,
    moreActions: { control: false },
    notes: { control: false },
  },
  name: 'RecordSingleDocument1',
  render: (args) => (
    <StatefulRecordSingle
      args={args}
      block={RecordSingleDocument1Block}
      record={record}
    />
  ),
}
