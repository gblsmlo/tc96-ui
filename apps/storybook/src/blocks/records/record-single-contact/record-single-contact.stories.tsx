import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  RecordSingleContact1 as RecordSingleContact1Block,
  RecordSingleContact2 as RecordSingleContact2Block,
} from '@tc96/blocks/records/record-single'
import { fn } from 'storybook/test'
import { recordActivityStory } from '../shared/record-single/record-activity-story.ts'
import {
  recordSingleArgs,
  recordSingleArgTypes,
  recordSingleParameters,
  StatefulRecordSingle,
} from '../shared/record-single/record-single-story.tsx'
import { StatefulCrmWidget8 } from '../../widgets/crm-widget/fixtures/crm-widget-8-story.tsx'
import { companySummary, personSummary } from './fixtures/contact-summary.tsx'
import {
  person,
  personActivities,
  personActivitySeenAt,
} from './fixtures/record-single-contact-1.ts'
import {
  recordSingleContact1Labels,
  recordSingleContact1SchemasPtBr,
} from './fixtures/record-single-contact-1-texts.ts'
import {
  company,
  companyActivities,
  companyActivitySeenAt,
} from './fixtures/record-single-contact-2.ts'
import { recordSingleContact2SchemasPtBr } from './fixtures/record-single-contact-2-texts.ts'

const meta = {
  component: RecordSingleContact1Block,
  parameters: recordSingleParameters,
  subcomponents: { RecordSingleContact2: RecordSingleContact2Block },
  tags: ['!autodocs'],
  title: 'Blocks/Records/Record Single',
} satisfies Meta<typeof RecordSingleContact1Block>

export default meta

export const RecordSingleContact1: StoryObj<typeof RecordSingleContact1Block> =
  {
    ...recordActivityStory('person', {
      entries: personActivities,
      seenAt: personActivitySeenAt,
    }),
    args: {
      ...recordSingleArgs,
      ...person,
      labels: recordSingleContact1Labels,
      onTitleChange: fn(),
      schemas: recordSingleContact1SchemasPtBr,
    },
    argTypes: { ...recordSingleArgTypes, summary: { control: false } },
    name: 'RecordSingleContact1',
    render: (args) => (
      <StatefulRecordSingle
        args={{
          ...args,
          summary: (
            <StatefulCrmWidget8 {...personSummary} pending={args.pending} />
          ),
        }}
        block={RecordSingleContact1Block}
        record="person"
      />
    ),
  }

export const RecordSingleContact2: StoryObj<typeof RecordSingleContact2Block> =
  {
    ...recordActivityStory('company', {
      entries: companyActivities,
      seenAt: companyActivitySeenAt,
    }),
    args: {
      ...recordSingleArgs,
      ...company,
      labels: { ...recordSingleArgs.labels, title: 'Título' },
      onTitleChange: fn(),
      schemas: recordSingleContact2SchemasPtBr,
    },
    argTypes: { ...recordSingleArgTypes, summary: { control: false } },
    name: 'RecordSingleContact2',
    render: (args) => (
      <StatefulRecordSingle
        args={{
          ...args,
          summary: (
            <StatefulCrmWidget8 {...companySummary} pending={args.pending} />
          ),
        }}
        block={RecordSingleContact2Block}
        record="company"
      />
    ),
  }
