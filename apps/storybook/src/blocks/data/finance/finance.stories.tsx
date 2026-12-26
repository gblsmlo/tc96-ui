import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  Finance1 as Finance1Block,
  type Finance1Props,
} from '@tc96/blocks/data/finance/finance-1'
import {
  Finance2 as Finance2Block,
  type Finance2Props,
} from '@tc96/blocks/data/finance/finance-2'
import {
  Finance3 as Finance3Block,
  type Finance3Props,
} from '@tc96/blocks/data/finance/finance-3'
import {
  Finance4 as Finance4Block,
  type Finance4Props,
} from '@tc96/blocks/data/finance/finance-4'
import {
  Finance5 as Finance5Block,
  type Finance5Props,
} from '@tc96/blocks/data/finance/finance-5'
import {
  Finance6 as Finance6Block,
  type Finance6Props,
} from '@tc96/blocks/data/finance/finance-6'
import { fn } from 'storybook/test'
import { metaComponent } from '../../../test-utils/meta-component.ts'
import { CollectionScreen } from '../shared/collection-screen.tsx'
import { storedStory } from '../shared/stored-story.ts'
import { entryCountsOf } from './fixtures/dataset.ts'
import {
  createFinanceAdjustment,
  createFinanceClientMoney,
  createFinanceEntry,
  createFinancePayment,
  createFinanceReceivable,
} from './fixtures/finance-create.tsx'
import {
  clientMoneyResource,
  entriesResource,
  installmentsResource,
  paymentsResource,
  receivablesResource,
  statementResource,
} from './fixtures/finance-api.ts'
import { fintechDataset } from './fixtures/fintech.ts'
import {
  householdCards,
  householdInstallmentMonths,
  householdInstallments,
} from './fixtures/household.ts'
import { lawtechDataset } from './fixtures/lawtech.ts'
import { savedPreferenceStory } from '../shared/saved-preference.tsx'

const { accounts, cases, categories, clients, entries, owners } = lawtechDataset

const meta = {
  args: {
    accounts,
    catalogs: { cases, clients, owners },
    categories,
    counts: entryCountsOf(entries),
    locale: 'pt-BR',
    onAction: fn(),
    onStateChange: fn(),
    records: entries,
  },
  component: metaComponent<Finance1Props>(Finance1Block),
  parameters: { layout: 'padded' },
  render: (args) => (
    <CollectionScreen
      {...args}
      block={Finance1Block}
      create={createFinanceEntry(lawtechDataset)}
      resource={entriesResource}
    />
  ),
  subcomponents: {
    Finance2: metaComponent<Finance2Props>(Finance2Block),
    Finance3: metaComponent<Finance3Props>(Finance3Block),
    Finance4: metaComponent<Finance4Props>(Finance4Block),
    Finance5: metaComponent<Finance5Props>(Finance5Block),
    Finance6: metaComponent<Finance6Props>(Finance6Block),
  },
  title: 'Blocks/Data/Finance',
} satisfies Meta<Finance1Props>

export default meta

type Story = StoryObj<typeof meta>

export const Finance1: Story = {
  ...storedStory(entriesResource),
  name: 'Finance1',
}

export const Finance2: Story = {
  ...storedStory(receivablesResource),
  args: { records: lawtechDataset.receivables as never },
  name: 'Finance2',
  render: (args) => (
    <CollectionScreen
      {...args}
      block={Finance2Block}
      create={createFinanceReceivable(lawtechDataset)}
      resource={receivablesResource}
    />
  ),
}

export const Finance3: Story = {
  ...storedStory(statementResource),
  args: {
    accounts: fintechDataset.accounts,
    catalogs: { periods: fintechDataset.periods } as never,
    categories: fintechDataset.categories,
    records: fintechDataset.statementLines as never,
  },
  name: 'Finance3',
  render: (args) => (
    <CollectionScreen
      {...args}
      block={Finance3Block}
      create={createFinanceAdjustment(fintechDataset)}
      resource={statementResource}
    />
  ),
}

export const Finance4: Story = {
  ...storedStory(paymentsResource),
  args: { records: fintechDataset.payments as never },
  name: 'Finance4',
  render: (args) => (
    <CollectionScreen
      {...args}
      block={Finance4Block}
      create={createFinancePayment()}
      resource={paymentsResource}
    />
  ),
}

export const Finance5: Story = {
  ...storedStory(clientMoneyResource),
  args: { records: lawtechDataset.clientBalances as never },
  name: 'Finance5',
  render: (args) => (
    <CollectionScreen
      {...args}
      block={Finance5Block}
      create={createFinanceClientMoney(lawtechDataset)}
      resource={clientMoneyResource}
    />
  ),
}

export const Finance6: StoryObj<Finance6Props> = {
  ...storedStory(installmentsResource),
  args: {
    locale: 'pt-BR',
    onAction: fn(),
    onStateChange: fn(),
    catalogs: { cards: householdCards },
    months: householdInstallmentMonths,
    records: householdInstallments,
  },
  name: 'Finance6',
  render: (args) => (
    <CollectionScreen
      {...args}
      block={Finance6Block}
      resource={installmentsResource}
    />
  ),
}

export const Finance6SavesThePreference: StoryObj<Finance6Props> =
  savedPreferenceStory(installmentsResource, { pageSize: 50 }, Finance6)
