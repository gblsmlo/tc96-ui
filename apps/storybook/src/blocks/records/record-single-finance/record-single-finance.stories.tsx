import type { Meta, StoryObj } from '@storybook/react-vite'
import { RecordSingleFinance1 as RecordSingleFinance1Block } from '@tc96/blocks/records/record-single-finance/record-single-finance-1'
import { RecordSingleFinance2 as RecordSingleFinance2Block } from '@tc96/blocks/records/record-single-finance/record-single-finance-2'
import { RecordSingleFinance3 as RecordSingleFinance3Block } from '@tc96/blocks/records/record-single-finance/record-single-finance-3'
import { fn } from 'storybook/test'
import { recordActivityStory } from '../shared/record-single/record-activity-story.ts'
import {
  recordSingleArgs,
  recordSingleArgTypes,
  recordSingleParameters,
} from '../shared/record-single/record-single-story.tsx'
import {
  ClientMoneyPage,
  EntryPage,
  PaymentPage,
} from './fixtures/finance-page-story.tsx'
import { financeLabels, financeSeenAt } from './fixtures/finance-record-data.ts'
import { entry, entryActivities } from './fixtures/record-single-finance-1.ts'
import {
  recordSingleFinance1Labels,
  recordSingleFinance1SchemasPtBr,
} from './fixtures/record-single-finance-1-texts.ts'
import {
  payment,
  paymentActivities,
} from './fixtures/record-single-finance-2.ts'
import { recordSingleFinance2SchemasPtBr } from './fixtures/record-single-finance-2-texts.ts'
import {
  clientMoney,
  clientMoneyActivities,
} from './fixtures/record-single-finance-3.ts'
import { recordSingleFinance3SchemasPtBr } from './fixtures/record-single-finance-3-texts.ts'

const meta = {
  component: RecordSingleFinance1Block,
  id: 'blocks-records-finance-single',
  parameters: recordSingleParameters,
  subcomponents: {
    RecordSingleFinance2: RecordSingleFinance2Block,
    RecordSingleFinance3: RecordSingleFinance3Block,
  },
  tags: ['!autodocs'],
  title: 'Blocks/Records/Finance',
} satisfies Meta<typeof RecordSingleFinance1Block>

export default meta

const financeArgs = {
  ...recordSingleArgs,
  labels: financeLabels,
  onMoreAction: fn(),
}
const financeArgTypes = {
  ...recordSingleArgTypes,
  moreActions: { control: false },
  summary: { control: false },
} as const

export const RecordSingleFinance1: StoryObj<typeof RecordSingleFinance1Block> =
  {
    ...recordActivityStory('entry', {
      entries: entryActivities,
      seenAt: financeSeenAt,
    }),
    args: {
      ...financeArgs,
      ...entry,
      labels: recordSingleFinance1Labels,
      onItemAction: fn(),
      onTitleChange: fn(),
      schemas: recordSingleFinance1SchemasPtBr,
    },
    argTypes: financeArgTypes,
    name: 'RecordSingleFinance1',
    render: (args) => <EntryPage {...args} />,
  }

export const RecordSingleFinance2: StoryObj<typeof RecordSingleFinance2Block> =
  {
    ...recordActivityStory('payment', {
      entries: paymentActivities,
      seenAt: financeSeenAt,
    }),
    args: {
      ...financeArgs,
      ...payment,
      schemas: recordSingleFinance2SchemasPtBr,
    },
    argTypes: financeArgTypes,
    name: 'RecordSingleFinance2',
    render: (args) => <PaymentPage {...args} />,
  }

export const RecordSingleFinance3: StoryObj<typeof RecordSingleFinance3Block> =
  {
    ...recordActivityStory('client-money', {
      entries: clientMoneyActivities,
      seenAt: financeSeenAt,
    }),
    args: {
      ...financeArgs,
      ...clientMoney,
      schemas: recordSingleFinance3SchemasPtBr,
    },
    argTypes: financeArgTypes,
    name: 'RecordSingleFinance3',
    render: (args) => <ClientMoneyPage {...args} />,
  }
