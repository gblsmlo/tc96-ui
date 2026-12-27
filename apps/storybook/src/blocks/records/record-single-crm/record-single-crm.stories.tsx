import type { Meta, StoryObj } from '@storybook/react-vite'
import { RecordSingleCrm1 as RecordSingleCrm1Block } from '@tc96/blocks/records/record-single-crm/record-single-crm-1'
import { recordActivityStory } from '../shared/record-single/record-activity-story.ts'
import {
  recordSingleArgs,
  recordSingleArgTypes,
  recordSingleParameters,
  StatefulRecordSingle,
} from '../shared/record-single/record-single-story.tsx'
import {
  crmActivities,
  crmActivitySeenAt,
  crmRecord,
} from './fixtures/record-single-crm-1.ts'
import { recordSingleCrm1SchemasPtBr } from './fixtures/record-single-crm-1-texts.ts'

const meta = {
  component: RecordSingleCrm1Block,
  id: 'blocks-records-crm-single',
  parameters: recordSingleParameters,
  tags: ['!autodocs'],
  title: 'Blocks/Records/CRM',
} satisfies Meta<typeof RecordSingleCrm1Block>

export default meta

const record = 'crm-pix'

export const RecordSingleCrm1: StoryObj<typeof RecordSingleCrm1Block> = {
  ...recordActivityStory(record, {
    entries: crmActivities,
    seenAt: crmActivitySeenAt,
  }),
  args: {
    ...recordSingleArgs,
    ...crmRecord,
    schemas: recordSingleCrm1SchemasPtBr,
  },
  argTypes: recordSingleArgTypes,
  name: 'RecordSingleCrm1',
  render: (args) => (
    <StatefulRecordSingle
      args={args}
      block={RecordSingleCrm1Block}
      record={record}
    />
  ),
}
