import type { Meta, StoryObj } from '@storybook/react-vite'
import { RecordSingleContacts1 as RecordSingleContacts1Block } from '@tc96/blocks/records/record-single-contacts/record-single-contacts-1'
import { RecordSingleContacts2 as RecordSingleContacts2Block } from '@tc96/blocks/records/record-single-contacts/record-single-contacts-2'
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
} from './fixtures/record-single-contacts-1.ts'
import {
  recordSingleContacts1Labels,
  recordSingleContacts1SchemasPtBr,
} from './fixtures/record-single-contacts-1-texts.ts'
import {
  company,
  companyActivities,
  companyActivitySeenAt,
} from './fixtures/record-single-contacts-2.ts'
import { recordSingleContacts2SchemasPtBr } from './fixtures/record-single-contacts-2-texts.ts'

const meta = {
  component: RecordSingleContacts1Block,
  id: 'blocks-records-contacts-single',
  parameters: recordSingleParameters,
  subcomponents: { RecordSingleContacts2: RecordSingleContacts2Block },
  tags: ['!autodocs'],
  title: 'Blocks/Records/Contacts',
} satisfies Meta<typeof RecordSingleContacts1Block>

export default meta

export const RecordSingleContacts1: StoryObj<
  typeof RecordSingleContacts1Block
> = {
  ...recordActivityStory('person', {
    entries: personActivities,
    seenAt: personActivitySeenAt,
  }),
  args: {
    ...recordSingleArgs,
    ...person,
    labels: recordSingleContacts1Labels,
    onTitleChange: fn(),
    schemas: recordSingleContacts1SchemasPtBr,
  },
  argTypes: { ...recordSingleArgTypes, summary: { control: false } },
  name: 'RecordSingleContacts1',
  render: (args) => (
    <StatefulRecordSingle
      args={{
        ...args,
        summary: (
          <StatefulCrmWidget8 {...personSummary} pending={args.pending} />
        ),
      }}
      block={RecordSingleContacts1Block}
      record="person"
    />
  ),
}

export const RecordSingleContacts2: StoryObj<
  typeof RecordSingleContacts2Block
> = {
  ...recordActivityStory('company', {
    entries: companyActivities,
    seenAt: companyActivitySeenAt,
  }),
  args: {
    ...recordSingleArgs,
    ...company,
    labels: { ...recordSingleArgs.labels, title: 'Título' },
    onTitleChange: fn(),
    schemas: recordSingleContacts2SchemasPtBr,
  },
  argTypes: { ...recordSingleArgTypes, summary: { control: false } },
  name: 'RecordSingleContacts2',
  render: (args) => (
    <StatefulRecordSingle
      args={{
        ...args,
        summary: (
          <StatefulCrmWidget8 {...companySummary} pending={args.pending} />
        ),
      }}
      block={RecordSingleContacts2Block}
      record="company"
    />
  ),
}
