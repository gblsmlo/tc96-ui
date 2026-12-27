import type { Meta, StoryObj } from '@storybook/react-vite'
import { RecordSingleCrm1 as RecordSingleCrm1Block } from '@tc96/blocks/records/record-single-crm/record-single-crm-1'
import { RecordSingleCrm2 as RecordSingleCrm2Block } from '@tc96/blocks/records/record-single-crm/record-single-crm-2'
import { RecordSingleCrm3 as RecordSingleCrm3Block } from '@tc96/blocks/records/record-single-crm/record-single-crm-3'
import { RecordSingleCrm4 as RecordSingleCrm4Block } from '@tc96/blocks/records/record-single-crm/record-single-crm-4'
import { StatefulCrmWidget8 } from '../../widgets/crm-widget/fixtures/crm-widget-8-story.tsx'
import { fn } from 'storybook/test'
import { recordActivityStory } from '../shared/record-single/record-activity-story.ts'
import {
  recordSingleArgs,
  recordSingleArgTypes,
  recordSingleParameters,
  StatefulRecordSingle,
} from '../shared/record-single/record-single-story.tsx'
import { crmSeenAt } from './fixtures/crm-record-data.ts'
import { crmLabels } from './fixtures/crm-record-texts.ts'
import { accountSummary } from './fixtures/crm-summary.tsx'
import { StatefulSalesContact } from './fixtures/sales-contact-story.tsx'
import { StatefulOpportunity } from './fixtures/opportunity-story.tsx'
import {
  crmActivities,
  crmActivitySeenAt,
  crmRecord,
} from './fixtures/record-single-crm-1.ts'
import { recordSingleCrm1SchemasPtBr } from './fixtures/record-single-crm-1-texts.ts'
import { crm2Activities, crm2Record } from './fixtures/record-single-crm-2.ts'
import { recordSingleCrm2SchemasPtBr } from './fixtures/record-single-crm-2-texts.ts'
import { crm3Activities, crm3Record } from './fixtures/record-single-crm-3.ts'
import { recordSingleCrm3SchemasPtBr } from './fixtures/record-single-crm-3-texts.ts'
import { crm4Activities, crm4Record } from './fixtures/record-single-crm-4.ts'
import { recordSingleCrm4SchemasPtBr } from './fixtures/record-single-crm-4-texts.ts'

const meta = {
  component: RecordSingleCrm1Block,
  id: 'blocks-records-crm-single',
  parameters: recordSingleParameters,
  subcomponents: {
    RecordSingleCrm2: RecordSingleCrm2Block,
    RecordSingleCrm3: RecordSingleCrm3Block,
    RecordSingleCrm4: RecordSingleCrm4Block,
  },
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

const crmArgs = { ...recordSingleArgs, labels: crmLabels, onMoreAction: fn() }
const crmArgTypes = {
  ...recordSingleArgTypes,
  moreActions: { control: false },
  summary: { control: false },
} as const

export const RecordSingleCrm2: StoryObj<typeof RecordSingleCrm2Block> = {
  ...recordActivityStory('account', {
    entries: crm2Activities,
    seenAt: crmSeenAt,
  }),
  args: {
    ...crmArgs,
    ...crm2Record,
    schemas: recordSingleCrm2SchemasPtBr,
  },
  argTypes: crmArgTypes,
  name: 'RecordSingleCrm2',
  render: (args) => (
    <StatefulRecordSingle
      args={{
        ...args,
        summary: (
          <StatefulCrmWidget8 {...accountSummary} pending={args.pending} />
        ),
      }}
      block={RecordSingleCrm2Block}
      record="account"
    />
  ),
}

export const RecordSingleCrm3: StoryObj<typeof RecordSingleCrm3Block> = {
  ...recordActivityStory('sales-contact', {
    entries: crm3Activities,
    seenAt: crmSeenAt,
  }),
  args: {
    ...crmArgs,
    ...crm3Record,
    labels: {
      ...crmLabels,
      newCompany: 'Nova empresa',
      openWebsite: (name) => `Abrir o site de ${name}`,
    },
    onCompanyCreate: fn(),
    schemas: recordSingleCrm3SchemasPtBr,
  },
  argTypes: crmArgTypes,
  name: 'RecordSingleCrm3',
  render: (args) => <StatefulSalesContact {...args} />,
}

export const RecordSingleCrm4: StoryObj<typeof RecordSingleCrm4Block> = {
  ...recordActivityStory('opportunity', {
    entries: crm4Activities,
    seenAt: crmSeenAt,
  }),
  args: {
    ...crmArgs,
    ...crm4Record,
    onNextStepAdd: fn(),
    schemas: recordSingleCrm4SchemasPtBr,
  },
  argTypes: crmArgTypes,
  name: 'RecordSingleCrm4',
  render: (args) => <StatefulOpportunity {...args} />,
}
