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
import { QueryScreen } from '../shared/query-screen.tsx'
import { entryCountsOf } from './fixtures/dataset.ts'
import {
  createFinanceAdjustment,
  createFinanceClientMoney,
  createFinanceEntry,
  createFinancePayment,
  createFinanceReceivable,
} from './fixtures/finance-create.tsx'
import { FinanceScreen } from './fixtures/finance-screen.tsx'
import { fintechDataset } from './fixtures/fintech.ts'
import {
  householdCards,
  householdInstallmentMonths,
  householdInstallments,
} from './fixtures/household.ts'
import { lawtechDataset } from './fixtures/lawtech.ts'
import { finance1DefinitionPtBr } from './fixtures/finance-1-definition-texts.ts'
import { finance2DefinitionPtBr } from './fixtures/finance-2-definition-texts.ts'
import { finance3DefinitionPtBr } from './fixtures/finance-3-definition-texts.ts'
import { finance4DefinitionPtBr } from './fixtures/finance-4-definition-texts.ts'
import { finance5DefinitionPtBr } from './fixtures/finance-5-definition-texts.ts'
import { finance6DefinitionPtBr } from './fixtures/finance-6-definition-texts.ts'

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
    <FinanceScreen
      {...args}
      block={Finance1Block as never}
      create={createFinanceEntry(lawtechDataset)}
      definition={finance1DefinitionPtBr}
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

export const Finance1: Story = { name: 'Finance1' }

export const Finance2: Story = {
  args: { records: lawtechDataset.receivables as never },
  name: 'Finance2',
  render: (args) => (
    <FinanceScreen
      {...args}
      block={Finance2Block as never}
      create={createFinanceReceivable(lawtechDataset)}
      definition={finance2DefinitionPtBr}
    />
  ),
}

export const Finance3: Story = {
  args: {
    accounts: fintechDataset.accounts,
    catalogs: { periods: fintechDataset.periods } as never,
    categories: fintechDataset.categories,
    defaultState: { filters: { account: 'itau' } },
    records: fintechDataset.statementLines as never,
  },
  name: 'Finance3',
  render: (args) => (
    <FinanceScreen
      {...args}
      block={Finance3Block as never}
      create={createFinanceAdjustment(fintechDataset)}
      definition={finance3DefinitionPtBr}
    />
  ),
}

export const Finance4: Story = {
  args: { records: fintechDataset.payments as never },
  name: 'Finance4',
  render: (args) => (
    <FinanceScreen
      {...args}
      block={Finance4Block as never}
      create={createFinancePayment()}
      definition={finance4DefinitionPtBr}
    />
  ),
}

export const Finance5: Story = {
  args: { records: lawtechDataset.clientBalances as never },
  name: 'Finance5',
  render: (args) => (
    <FinanceScreen
      {...args}
      block={Finance5Block as never}
      create={createFinanceClientMoney(lawtechDataset)}
      definition={finance5DefinitionPtBr}
    />
  ),
}

export const Finance6: StoryObj<Finance6Props> = {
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
    <QueryScreen
      {...args}
      block={Finance6Block}
      definition={finance6DefinitionPtBr}
      matches={(item, _filter, value) => item.card === value}
      records={args.records}
      sortValue={(item, sort) => {
        if (sort === 'amount') return item.amountCents
        return sort === 'remaining' ? item.remainingCents : item.endsOn
      }}
    />
  ),
}
