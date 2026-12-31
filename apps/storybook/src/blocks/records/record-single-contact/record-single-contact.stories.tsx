import { recordSingleContact1Labels } from '@tc96/locales/pt-BR/blocks/records/record-single-contact'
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
  company,
  companyActivities,
  companyActivitySeenAt,
} from './fixtures/record-single-contact-2.ts'
import { recordSingleContact1Schemas } from '@tc96/blocks/records/record-single-contact/record-single-contact-1'
import { withTexts } from '@tc96/core/texts'
import {
  recordSingleContact1Texts,
  recordSingleContact2Texts,
} from '@tc96/locales/pt-BR/blocks/records/record-single-contact'
import { recordSingleContact2Schemas } from '@tc96/blocks/records/record-single-contact/record-single-contact-2'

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
      schemas: withTexts(
        recordSingleContact1Schemas,
        recordSingleContact1Texts,
      ),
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
      schemas: withTexts(
        recordSingleContact2Schemas,
        recordSingleContact2Texts,
      ),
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
