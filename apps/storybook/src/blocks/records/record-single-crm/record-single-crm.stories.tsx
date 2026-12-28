import type { Meta, StoryObj } from '@storybook/react-vite'
import { RecordSingleCrm1 as RecordSingleCrm1Block } from '@tc96/blocks/records/record-single-crm/record-single-crm-1'
import { RecordSingleCrm2 as RecordSingleCrm2Block } from '@tc96/blocks/records/record-single-crm/record-single-crm-2'
import { RecordSingleCrm3 as RecordSingleCrm3Block } from '@tc96/blocks/records/record-single-crm/record-single-crm-3'
import { RecordSingleCrm4 as RecordSingleCrm4Block } from '@tc96/blocks/records/record-single-crm/record-single-crm-4'
import { fn } from 'storybook/test'
import { recordActivityStory } from '../shared/record-single/record-activity-story.ts'
import {
  recordSingleArgs,
  recordSingleArgTypes,
  recordSingleParameters,
  StatefulRecordSingle,
} from '../shared/record-single/record-single-story.tsx'
import { crmNotes, leadNotes } from './fixtures/crm-notes.ts'
import { crmPageStory } from './fixtures/crm-page-api.ts'
import {
  StoredCompanyPage,
  StoredOpportunityPage,
  StoredPersonPage,
} from './fixtures/crm-page-story.tsx'
import { crmSeenAt } from './fixtures/crm-record-data.ts'
import { crmLabels } from './fixtures/crm-record-texts.ts'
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
    labels: { ...recordSingleArgs.labels, title: 'Título' },
    notes: {
      ...crmNotes("Escreva sobre este registro ou digite '/' para blocos"),
      defaultValue: leadNotes,
      onValueChange: fn(),
    },
    onTitleChange: fn(),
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
  ...crmPageStory('exemplo-alimentos', crm2Record, {
    entries: crm2Activities,
    seenAt: crmSeenAt,
  }),
  args: {
    ...crmArgs,
    notes: crmNotes("Escreva sobre esta empresa ou digite '/' para blocos"),
    title: crm2Record.title,
    schemas: recordSingleCrm2SchemasPtBr,
  },
  argTypes: crmArgTypes,
  name: 'RecordSingleCrm2',
  render: (args) => <StoredCompanyPage {...args} />,
}

export const RecordSingleCrm3: StoryObj<typeof RecordSingleCrm3Block> = {
  ...crmPageStory('marta-vilela', crm3Record, {
    entries: crm3Activities,
    seenAt: crmSeenAt,
  }),
  args: {
    ...crmArgs,
    notes: crmNotes("Escreva sobre esta pessoa ou digite '/' para blocos"),
    title: crm3Record.title,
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
  render: (args) => <StoredPersonPage {...args} />,
}

export const RecordSingleCrm4: StoryObj<typeof RecordSingleCrm4Block> = {
  ...crmPageStory('plano-anual', crm4Record, {
    entries: crm4Activities,
    seenAt: crmSeenAt,
  }),
  args: {
    ...crmArgs,
    notes: crmNotes(
      "Escreva sobre esta oportunidade ou digite '/' para blocos",
    ),
    title: crm4Record.title,
    onNextStepAdd: fn(),
    schemas: recordSingleCrm4SchemasPtBr,
  },
  argTypes: crmArgTypes,
  name: 'RecordSingleCrm4',
  render: (args) => <StoredOpportunityPage {...args} />,
}
