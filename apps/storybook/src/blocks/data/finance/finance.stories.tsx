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
import { fn } from 'storybook/test'
import { metaComponent } from '../../../test-utils/meta-component.ts'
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
import { lawtechDataset } from './fixtures/lawtech.ts'
import { finance1DefinitionPtBr } from '../../../vocabulary/pt-br/blocks/data/finance/finance-1/finance-1-definition.ts'
import { finance2DefinitionPtBr } from '../../../vocabulary/pt-br/blocks/data/finance/finance-2/finance-2-definition.ts'
import { finance3DefinitionPtBr } from '../../../vocabulary/pt-br/blocks/data/finance/finance-3/finance-3-definition.ts'
import { finance4DefinitionPtBr } from '../../../vocabulary/pt-br/blocks/data/finance/finance-4/finance-4-definition.ts'
import { finance5DefinitionPtBr } from '../../../vocabulary/pt-br/blocks/data/finance/finance-5/finance-5-definition.ts'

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
