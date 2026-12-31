import { recordSingleFinance1Labels } from '@tc96/locales/pt-BR/blocks/records/record-single-finance'
import { recordSingleHeadingLabels } from '@tc96/locales/pt-BR/blocks/records/shared/record-single'
import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  RecordSingleFinance1 as RecordSingleFinance1Block,
  RecordSingleFinance2 as RecordSingleFinance2Block,
  RecordSingleFinance3 as RecordSingleFinance3Block,
} from '@tc96/blocks/records/record-single'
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
import { financeSeenAt } from './fixtures/finance-record-data.ts'
import { entry, entryActivities } from './fixtures/record-single-finance-1.ts'
import {
  payment,
  paymentActivities,
} from './fixtures/record-single-finance-2.ts'
import {
  clientMoney,
  clientMoneyActivities,
} from './fixtures/record-single-finance-3.ts'
import { recordSingleFinance1Schemas } from '@tc96/blocks/records/record-single-finance/record-single-finance-1'
import { withTexts } from '@tc96/core/texts'
import {
  recordSingleFinance1Texts,
  recordSingleFinance2Texts,
  recordSingleFinance3Texts,
} from '@tc96/locales/pt-BR/blocks/records/record-single-finance'
import { inReais } from '../../../config/in-reais.ts'
import { recordSingleFinance2Schemas } from '@tc96/blocks/records/record-single-finance/record-single-finance-2'
import { recordSingleFinance3Schemas } from '@tc96/blocks/records/record-single-finance/record-single-finance-3'

const meta = {
  component: RecordSingleFinance1Block,
  parameters: recordSingleParameters,
  subcomponents: {
    RecordSingleFinance2: RecordSingleFinance2Block,
    RecordSingleFinance3: RecordSingleFinance3Block,
  },
  tags: ['!autodocs'],
  title: 'Blocks/Records/Record Single',
} satisfies Meta<typeof RecordSingleFinance1Block>

export default meta

const financeArgs = {
  ...recordSingleArgs,
  labels: recordSingleHeadingLabels,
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
      schemas: inReais(
        withTexts(recordSingleFinance1Schemas, recordSingleFinance1Texts),
      ),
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
      schemas: inReais(
        withTexts(recordSingleFinance2Schemas, recordSingleFinance2Texts),
      ),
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
      schemas: withTexts(
        recordSingleFinance3Schemas,
        recordSingleFinance3Texts,
      ),
    },
    argTypes: financeArgTypes,
    name: 'RecordSingleFinance3',
    render: (args) => <ClientMoneyPage {...args} />,
  }
