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
import {
  Finance7 as Finance7Block,
  type Finance7Props,
} from '@tc96/blocks/data/finance/finance-7'
import {
  Finance8 as Finance8Block,
  type Finance8Props,
} from '@tc96/blocks/data/finance/finance-8'
import {
  Finance9 as Finance9Block,
  type Finance9Props,
} from '@tc96/blocks/data/finance/finance-9'
import {
  Finance10 as Finance10Block,
  type Finance10Props,
} from '@tc96/blocks/data/finance/finance-10'
import {
  Finance11 as Finance11Block,
  type Finance11Props,
} from '@tc96/blocks/data/finance/finance-11'
import {
  Finance12 as Finance12Block,
  type Finance12Props,
} from '@tc96/blocks/data/finance/finance-12'
import {
  Finance13 as Finance13Block,
  type Finance13Props,
} from '@tc96/blocks/data/finance/finance-13'
import { fn } from 'storybook/test'
import { metaComponent } from '../../../test-utils/meta-component.ts'
import { CollectionScreen } from '../shared/collection-screen.tsx'
import { storedStory } from '../shared/stored-story.ts'
import { entryCountsOf } from './fixtures/dataset.ts'
import {
  householdAccounts,
  householdAccountTotals,
} from './fixtures/finance-7-accounts.ts'
import { accountBalancesResource } from './fixtures/finance-7-api.ts'
import { creditCardsResource } from './fixtures/finance-8-api.ts'
import {
  householdCardHolders,
  householdCreditCards,
} from './fixtures/finance-8-cards.ts'
import { cardInvoiceResource } from './fixtures/finance-9-api.ts'
import {
  householdCardBuyers,
  householdCardInvoiceId,
  householdCardInvoices,
  householdCardPurchases,
  householdPurchaseCategories,
} from './fixtures/finance-9-invoice.ts'
import { CardInvoiceScreen } from './fixtures/finance-9-screen.tsx'
import { budgetResource } from './fixtures/finance-10-api.ts'
import {
  budgetMonthOf,
  householdBudgetLines,
} from './fixtures/finance-10-budget.ts'
import { BudgetScreen } from './fixtures/finance-10-screen.tsx'
import { goalsResource } from './fixtures/finance-11-api.ts'
import {
  householdGoalOwners,
  householdGoals,
} from './fixtures/finance-11-goals.ts'
import { holdingsResource } from './fixtures/finance-12-api.ts'
import {
  householdHoldings,
  householdInvestmentClasses,
} from './fixtures/finance-12-holdings.ts'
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
import { wishlistResource } from './fixtures/finance-13-api.ts'
import {
  householdPeople,
  householdWishes,
} from './fixtures/finance-13-wishes.ts'
import { fintechDataset } from './fixtures/fintech.ts'
import {
  householdCards,
  householdInstallmentMonths,
  householdInstallments,
} from './fixtures/household.ts'
import { lawtechDataset } from './fixtures/lawtech.ts'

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
    Finance7: metaComponent<Finance7Props>(Finance7Block),
    Finance8: metaComponent<Finance8Props>(Finance8Block),
    Finance9: metaComponent<Finance9Props>(Finance9Block),
    Finance10: metaComponent<Finance10Props>(Finance10Block),
    Finance11: metaComponent<Finance11Props>(Finance11Block),
    Finance12: metaComponent<Finance12Props>(Finance12Block),
    Finance13: metaComponent<Finance13Props>(Finance13Block),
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

export const Finance7: StoryObj<Finance7Props> = {
  ...storedStory(accountBalancesResource),
  args: {
    locale: 'pt-BR',
    onAction: fn(),
    onStateChange: fn(),
    records: householdAccounts,
    totals: householdAccountTotals,
  },
  name: 'Finance7',
  render: (args) => (
    <CollectionScreen
      {...args}
      block={Finance7Block}
      resource={accountBalancesResource}
    />
  ),
}

export const Finance8: StoryObj<Finance8Props> = {
  ...storedStory(creditCardsResource),
  args: {
    catalogs: { holders: householdCardHolders },
    locale: 'pt-BR',
    onAction: fn(),
    onStateChange: fn(),
    records: householdCreditCards,
  },
  name: 'Finance8',
  render: (args) => (
    <CollectionScreen
      {...args}
      block={Finance8Block}
      resource={creditCardsResource}
    />
  ),
}

export const Finance9: StoryObj<Finance9Props> = {
  ...storedStory(cardInvoiceResource),
  args: {
    catalogs: { buyers: householdCardBuyers },
    categories: householdPurchaseCategories,
    invoiceId: householdCardInvoiceId,
    invoices: householdCardInvoices,
    locale: 'pt-BR',
    onAction: fn(),
    onStateChange: fn(),
    records: householdCardPurchases,
  },
  name: 'Finance9',
  render: (args) => <CardInvoiceScreen {...args} />,
}

export const Finance10: StoryObj<Finance10Props> = {
  ...storedStory(budgetResource),
  args: {
    locale: 'pt-BR',
    month: budgetMonthOf(householdBudgetLines),
    onAction: fn(),
    onStateChange: fn(),
    records: householdBudgetLines,
    unsavedCount: 0,
  },
  name: 'Finance10',
  render: ({ onAction, onStateChange }) => (
    <BudgetScreen onAction={onAction} onStateChange={onStateChange} />
  ),
}

export const Finance11: StoryObj<Finance11Props> = {
  ...storedStory(goalsResource),
  args: {
    catalogs: { owners: householdGoalOwners },
    locale: 'pt-BR',
    onAction: fn(),
    onStateChange: fn(),
    records: householdGoals,
  },
  name: 'Finance11',
  render: (args) => (
    <CollectionScreen
      {...args}
      block={Finance11Block}
      resource={goalsResource}
    />
  ),
}

export const Finance12: StoryObj<Finance12Props> = {
  ...storedStory(holdingsResource),
  args: {
    classes: householdInvestmentClasses,
    locale: 'pt-BR',
    onAction: fn(),
    onStateChange: fn(),
    records: householdHoldings,
  },
  name: 'Finance12',
  render: (args) => (
    <CollectionScreen
      {...args}
      block={Finance12Block}
      resource={holdingsResource}
    />
  ),
}

export const Finance13: StoryObj<Finance13Props> = {
  ...storedStory(wishlistResource),
  args: {
    catalogs: { people: householdPeople },
    locale: 'pt-BR',
    onAction: fn(),
    onStateChange: fn(),
    records: householdWishes,
  },
  decorators: [
    (Story) => (
      <div className="h-[calc(100dvh-2rem)]">
        <Story />
      </div>
    ),
  ],
  name: 'Finance13',
  render: (args) => (
    <CollectionScreen
      {...args}
      block={Finance13Block}
      resource={wishlistResource}
    />
  ),
}
