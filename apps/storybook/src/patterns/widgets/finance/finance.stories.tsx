import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  AssetList,
  AssetListItem,
  AssetStatWidget,
  BalanceWidget,
  BudgetWidget,
  CashFlowWidget,
  InvoiceStatusWidget,
  MarketShareWidget,
  MetricWidget,
  RiskScoreWidget,
  ShareBar,
  TransactionList,
  TransactionListItem,
  TransactionsWidget,
} from '@tc96/patterns'
import { Button } from '@tc96/primitives/button'
import { expect, fn, userEvent, within } from 'storybook/test'
import { metaComponent } from '../../../test-utils/meta-component'
import { FinanceCanvas, FinanceDashboardCanvas } from './finance-canvas.tsx'
import {
  type FinanceControls,
  financeControlArgs,
  financeControlArgTypes,
} from './finance-controls.ts'
import {
  AssetStatWithoutTrend,
  CashFlow as CashFlowCard,
  ComposedFinance,
  MarketLeaders,
  MarketShareBar,
  MonthlyBudget,
  Receivables,
  RecentTransactions,
  RiskAnalysis,
  RiskScoreBare,
  StakingYield,
  TotalBalance,
  ZcashReward,
} from './finance-layouts.tsx'

type Args = FinanceControls & FinanceBehaviorArgs

interface FinanceBehaviorArgs {
  onExpandedChange: (expanded: boolean) => void
  onPeriodChange: (period: string) => void
}

const meta = {
  args: { ...financeControlArgs, onExpandedChange: fn(), onPeriodChange: fn() },
  argTypes: {
    ...financeControlArgTypes,
    onExpandedChange: { control: false },
    onPeriodChange: { control: false },
  },
  component: metaComponent(BalanceWidget),
  decorators: [FinanceCanvas],
  parameters: {
    controls: { exclude: ['empty', 'riskTone', 'tone', 'widget'] },
    layout: 'padded',
  },
  render: (args) => <ComposedFinance key={args.widget} {...args} />,
  subcomponents: {
    AssetList,
    AssetListItem,
    AssetStatWidget,
    BudgetWidget,
    CashFlowWidget,
    InvoiceStatusWidget,
    MarketShareWidget,
    RiskScoreWidget,
    ShareBar,
    TransactionList,
    TransactionListItem,
    TransactionsWidget,
  },
  title: 'Patterns/Widgets/Finance',
} satisfies Meta<Args>

export default meta

type Story = StoryObj<Args>

export const Default: Story = {}

export const Balance: Story = {
  args: { widget: 'balance' },
}

export const Budget: Story = {
  args: { widget: 'budget' },
}

export const CashFlow: Story = {
  args: { widget: 'cash-flow' },
  name: 'Cash flow',
}

export const Transactions: Story = {
  args: { widget: 'transactions' },
}

export const InvoiceStatus: Story = {
  args: { widget: 'invoice-status' },
  name: 'Invoice status',
}

export const RiskScore: Story = {
  args: { widget: 'risk-score' },
  name: 'Risk score',
}

export const RiskScoreWarning: Story = {
  args: { riskTone: 'warning', widget: 'risk-score' },
  name: 'Risk score warning',
}

export const RiskScoreDestructive: Story = {
  args: { riskTone: 'destructive', widget: 'risk-score' },
  name: 'Risk score destructive',
}

export const RiskScoreInfo: Story = {
  args: { riskTone: 'info', widget: 'risk-score' },
  name: 'Risk score info',
}

export const AssetStat: Story = {
  args: { widget: 'asset-stat' },
  name: 'Asset stat',
}

export const AssetStatInverted: Story = {
  args: { tone: 'inverted', widget: 'asset-stat' },
  name: 'Asset stat inverted',
}

export const TransactionsEmpty: Story = {
  args: { empty: true, widget: 'transactions' },
  name: 'Transactions empty',
}

export const BalanceWithoutPeriods: Story = {
  render: () => (
    <ComposedFinance {...financeControlArgs} periods={false} widget="balance" />
  ),
}

export const BudgetWithAction: Story = {
  render: () => (
    <ComposedFinance
      {...financeControlArgs}
      action
      periods={false}
      widget="budget"
    />
  ),
}

export const MarketShareBarOnly: Story = {
  render: () => <MarketShareBar />,
}

export const RiskScoreMeterOnly: Story = {
  render: () => <RiskScoreBare />,
}

export const AssetStatWithoutChange: Story = {
  render: () => <AssetStatWithoutTrend />,
}

export const MarketOverview: Story = {
  decorators: [FinanceDashboardCanvas],
  tags: ['!dev', '!autodocs'],
  render: () => (
    <div className="grid w-full gap-4 md:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]">
      <div className="grid content-start gap-4">
        <MarketLeaders />
        <TotalBalance />
      </div>
      <div className="grid content-start gap-4">
        <RiskAnalysis />
        <div className="grid gap-4 sm:grid-cols-2">
          <ZcashReward tone="inverted" />
          <StakingYield />
        </div>
      </div>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(
      canvas.getByRole('region', { name: 'Market Leaders' }),
    ).toHaveTextContent('Bitcoin: 66.00%')
    await expect(
      canvas.getByRole('meter', { name: 'AI Risk Analysis' }),
    ).toHaveAttribute('aria-valuenow', '72')
  },
}

export const PersonalOverview: Story = {
  decorators: [FinanceDashboardCanvas],
  tags: ['!dev', '!autodocs'],
  render: () => (
    <div className="grid w-full gap-4 md:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)]">
      <div className="grid content-start gap-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <MetricWidget
            change={0.0412}
            changeLabel="vs. last month"
            label="Net worth"
            value={128450.3}
          />
          <MetricWidget
            change={-0.018}
            changeLabel="vs. last month"
            label="Monthly spend"
            value={2677.1}
          />
        </div>
        <MonthlyBudget />
      </div>
      <RecentTransactions />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(
      canvas.getByRole('region', { name: 'Budget' }),
    ).toHaveTextContent('$2,676.95')
    await expect(
      canvas.getByRole('list', { name: 'Recent transactions' }),
    ).toHaveTextContent('+$4,850.00')
  },
}

export const BusinessOverview: Story = {
  decorators: [FinanceDashboardCanvas],
  tags: ['!dev', '!autodocs'],
  render: () => (
    <div className="grid w-full gap-4 md:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]">
      <div className="grid content-start gap-4">
        <CashFlowCard />
        <div className="grid gap-4 sm:grid-cols-2">
          <MetricWidget
            change={0.126}
            changeLabel="vs. last quarter"
            label="Revenue"
            value={158750}
          />
          <MetricWidget
            change={0.034}
            changeLabel="vs. last quarter"
            format={{ style: 'percent' }}
            label="Gross margin"
            value={0.612}
          />
        </div>
      </div>
      <Receivables />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(
      canvas.getByRole('region', { name: 'Cash flow' }),
    ).toHaveTextContent('$158,600.00')
    await expect(
      canvas.getByRole('region', { name: 'Invoices' }),
    ).toHaveTextContent('Paid: 62.00%')
  },
}

const region = (canvasElement: HTMLElement, name: string) =>
  within(canvasElement).getByRole('region', { name })

export const MarketShareDerivesShares: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => (
    <MarketShareWidget
      endLabel="31 May"
      segments={[
        { change: 0.0044, id: 'btc', label: 'Bitcoin', value: 60 },
        { change: 0.0056, id: 'eth', label: 'Ethereum', value: 30 },
        { id: 'other', label: 'Others', value: 10 },
      ]}
      startLabel="1 May"
      title="Market Leaders"
    >
      <AssetList aria-label="Ativos">
        <AssetListItem
          meta="24h: +$500.00"
          name="Bitcoin"
          value="$115,485.04"
        />
      </AssetList>
    </MarketShareWidget>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const widget = region(canvasElement, 'Market Leaders')
    await expect(widget.textContent).toContain('Bitcoin: 60.00%')
    await expect(widget.textContent).toContain('Ethereum: 30.00%')
    await expect(widget.textContent).toContain('Others: 10.00%')
    await expect(widget.textContent).toContain('1 May')
    await expect(
      canvas.getByRole('list', { name: 'Ativos' }).textContent,
    ).toContain('24h: +$500.00')
  },
}

export const RiskScoreExposesAMeter: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => (
    <RiskScoreWidget
      score={72}
      stats={[
        { id: 'score', label: 'Risk Score', value: '72/100' },
        { id: 'suggestion', label: 'AI Suggestion', value: '15% BTC → ETH' },
      ]}
      title="AI Risk Analysis"
      tone="warning"
    />
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(
      canvas.getByRole('meter', { name: 'AI Risk Analysis' }),
    ).toHaveAttribute('aria-valuenow', '72')
    await expect(
      canvasElement.querySelector('[data-tone="warning"]'),
    ).toHaveClass('bg-warning')
    await expect(canvas.getByText('15% BTC → ETH').tagName).toBe('DD')
  },
}

export const InvertedAssetStatScopesDarkTheme: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => (
    <AssetStatWidget
      change={-0.0018}
      format={{ minimumIntegerDigits: 2, style: 'percent' }}
      label="Reward rate"
      name="Zcash"
      symbol="ZEC"
      tone="inverted"
      value={0.0934}
    />
  ),
  play: async ({ canvasElement }) => {
    await expect(
      canvasElement.querySelector('[data-slot="asset-stat-widget-scope"]'),
    ).toHaveClass('dark')
    await expect(
      within(canvasElement).getByRole('region', { name: /^Zcash ZEC$/ }),
    ).toBeVisible()
    await expect(canvasElement.textContent).toContain('09.34%')
  },
}

export const BalanceDescribesItsChart: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => (
    <BalanceWidget
      change={0.0412}
      changeLabel="vs. last month"
      chartLabel="Balance over the last 6 months"
      data={[
        { label: 'Jan', value: 10 },
        { label: 'Feb', value: 12 },
      ]}
      title="Total balance"
      value={48250.75}
    />
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(
      canvas.getByRole('img', { name: 'Balance over the last 6 months' }),
    ).toBeVisible()
    await expect(region(canvasElement, 'Total balance').textContent).toContain(
      '$48,250.75',
    )
  },
}

export const BalanceEmitsThePeriod: Story = {
  tags: ['!dev', '!autodocs'],
  render: ({ onPeriodChange }) => (
    <BalanceWidget
      chartLabel="Balance over the last 6 months"
      data={[
        { label: 'Jan', value: 10 },
        { label: 'Feb', value: 12 },
      ]}
      onPeriodChange={onPeriodChange}
      period="6m"
      periods={[
        { label: '1M', value: '1m' },
        { label: '6M', value: '6m' },
      ]}
      title="Total balance"
      value={48250.75}
    />
  ),
  play: async ({ args, canvasElement }) => {
    await userEvent.click(
      within(canvasElement).getByRole('button', { name: '1M' }),
    )
    await expect(args.onPeriodChange).toHaveBeenCalledOnce()
    await expect(args.onPeriodChange).toHaveBeenLastCalledWith('1m')
  },
}

export const BudgetSumsAndFlagsOverspend: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => (
    <BudgetWidget
      categories={[
        { id: 'food', label: 'Groceries', limit: 600, spent: 420 },
        { id: 'fun', label: 'Entertainment', limit: 200, spent: 260 },
      ]}
      title="Monthly budget"
    />
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const widget = region(canvasElement, 'Monthly budget')
    await expect(widget.textContent).toContain('$680.00')
    await expect(widget.textContent).toContain('Limite $800.00')
    await expect(widget.textContent).toContain('70.00%')
    await expect(
      canvas.getByRole('meter', { name: 'Groceries' }),
    ).toHaveAttribute('aria-valuenow', '420')
    await expect(
      canvas.getByRole('meter', { name: 'Entertainment' }),
    ).toHaveAttribute('aria-valuenow', '200')
    const over = canvasElement.querySelector('[data-over="true"]')
    await expect(over?.textContent).toContain('Entertainment')
    await expect(over?.querySelector('.bg-destructive')).not.toBeNull()
  },
}

export const BudgetIconAndBarShareColor: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => (
    <BudgetWidget
      categories={[
        {
          color: '#2563eb',
          icon: <svg aria-hidden="true" />,
          id: 'housing',
          label: 'Housing',
          limit: 1800,
          spent: 900,
        },
        { id: 'fallback', label: 'Fallback', limit: 100, spent: 10 },
      ]}
      title="Budget"
    />
  ),
  play: async ({ canvasElement }) => {
    const rows = [
      ...canvasElement.querySelectorAll('[data-slot="budget-category"]'),
    ]
    const circle = rows[0]?.querySelector('[data-slot="icon-frame"]')
    const bar = rows[0]?.querySelector(
      '[data-slot="meter-indicator"], [style*="background-color"]',
    )
    await expect(circle?.getAttribute('style')).toContain(
      'color: rgb(37, 99, 235)',
    )
    await expect(bar?.getAttribute('style')).toContain('rgb(37, 99, 235)')
    await expect(rows[1]?.querySelector('[data-slot="icon-frame"]')).toBeNull()
  },
}

export const BudgetPeriodsReplaceTheAction: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => (
    <BudgetWidget
      action={
        <Button size="sm" variant="ghost">
          View all
        </Button>
      }
      categories={[{ id: 'food', label: 'Groceries', limit: 600, spent: 420 }]}
      period="month"
      periodLabel="Budget period"
      periods={[
        { label: 'Week', value: 'week' },
        { label: 'Month', value: 'month' },
      ]}
      title="Budget"
    />
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(
      canvas.getByRole('group', { name: 'Budget period' }),
    ).toBeVisible()
    await expect(canvas.queryByRole('button', { name: 'View all' })).toBeNull()
  },
}

export const CashFlowTotalsAndFlagsANegativeNet: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => (
    <CashFlowWidget
      chartLabel="Cash flow over the quarter"
      data={[
        { expenses: 800, income: 1200, label: 'Jan' },
        { expenses: 1500, income: 1000, label: 'Feb' },
      ]}
      expensesLabel="Expenses"
      incomeLabel="Income"
      netLabel="Net"
      title="Cash flow"
    />
  ),
  play: async ({ canvasElement }) => {
    const widget = region(canvasElement, 'Cash flow')
    await expect(widget.textContent).toContain('Income$2,200.00')
    await expect(widget.textContent).toContain('Expenses$2,300.00')
    await expect(widget.textContent).toContain('Net-$100.00')
    await expect(
      widget.querySelector('.text-destructive-foreground')?.textContent,
    ).toBe('-$100.00')
  },
}

export const CashFlowDescribesItsChart: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => (
    <CashFlowWidget
      chartLabel="Cash flow over the quarter"
      data={[
        { expenses: 800, income: 1200, label: 'Jan' },
        { expenses: 1500, income: 1000, label: 'Feb' },
      ]}
      expensesLabel="Expenses"
      incomeLabel="Income"
      netLabel="Net"
      title="Cash flow"
    />
  ),
  play: async ({ canvasElement }) => {
    await expect(
      within(canvasElement).getByRole('img', {
        name: 'Cash flow over the quarter',
      }),
    ).toBeVisible()
  },
}

export const CashFlowEmitsThePeriod: Story = {
  tags: ['!dev', '!autodocs'],
  render: ({ onPeriodChange }) => (
    <CashFlowWidget
      chartLabel="Cash flow over the quarter"
      data={[
        { expenses: 800, income: 1200, label: 'Jan' },
        { expenses: 1500, income: 1000, label: 'Feb' },
      ]}
      expensesLabel="Expenses"
      incomeLabel="Income"
      netLabel="Net"
      onPeriodChange={onPeriodChange}
      period="q"
      periods={[
        { label: 'Quarter', value: 'q' },
        { label: 'Year', value: 'y' },
      ]}
      title="Cash flow"
    />
  ),
  play: async ({ args, canvasElement }) => {
    await userEvent.click(
      within(canvasElement).getByRole('button', { name: 'Year' }),
    )
    await expect(args.onPeriodChange).toHaveBeenCalledOnce()
    await expect(args.onPeriodChange).toHaveBeenLastCalledWith('y')
  },
}

export const TransactionsSignCredits: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => (
    <TransactionsWidget
      title="Recent transactions"
      transactions={[
        {
          amount: 2500,
          id: 'salary',
          meta: 'Salary · Jun 1',
          name: 'Acme Inc.',
        },
        {
          amount: -42.9,
          id: 'coffee',
          meta: 'Food · Jun 2',
          name: 'Coffee shop',
        },
      ]}
    />
  ),
  play: async ({ canvasElement }) => {
    const list = within(canvasElement).getByRole('list', {
      name: 'Recent transactions',
    })
    const amounts = [
      ...list.querySelectorAll('[data-slot="transaction-amount"]'),
    ]
    await expect(amounts.map((node) => node.textContent)).toEqual([
      '+$2,500.00',
      '-$42.90',
    ])
    await expect(amounts[0]).toHaveClass('text-success-foreground')
    await expect(
      canvasElement.querySelector('[data-kind="debit"]')?.textContent,
    ).toContain('Coffee shop')
  },
}

export const TransactionsShowTheEmptyLabel: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => (
    <TransactionsWidget
      emptyLabel="Nothing yet"
      title="Recent transactions"
      transactions={[]}
    />
  ),
  play: async ({ canvasElement }) => {
    await expect(within(canvasElement).getByText('Nothing yet')).toBeVisible()
  },
}

export const TransactionsCollapseAndExpand: Story = {
  tags: ['!dev', '!autodocs'],
  render: ({ onExpandedChange }) => (
    <TransactionsWidget
      onExpandedChange={onExpandedChange}
      title="Transactions"
      transactions={Array.from({ length: 12 }, (_, index) => ({
        amount: -(index + 1),
        id: `t${index}`,
        name: `Item ${index + 1}`,
      }))}
      visibleCount={5}
    />
  ),
  play: async ({ args, canvasElement }) => {
    const widget = region(canvasElement, 'Transactions')
    const scoped = within(widget)
    await expect(widget).toHaveAttribute('data-expanded', 'false')
    await expect(scoped.getAllByRole('listitem')).toHaveLength(5)
    await userEvent.click(
      scoped.getByRole('button', { name: 'Ver todas (+7)' }),
    )
    await expect(args.onExpandedChange).toHaveBeenCalledOnce()
    await expect(args.onExpandedChange).toHaveBeenLastCalledWith(true)
    await expect(widget).toHaveAttribute('data-expanded', 'true')
    await expect(scoped.getAllByRole('listitem')).toHaveLength(12)
    await expect(
      canvasElement.querySelector('[data-slot="transactions-scroll"]'),
    ).not.toBeNull()
    await userEvent.click(scoped.getByRole('button', { name: 'Ver menos' }))
    await expect(args.onExpandedChange).toHaveBeenCalledTimes(2)
    await expect(scoped.getAllByRole('listitem')).toHaveLength(5)
  },
}

export const InvoiceStatusTotalsAndShares: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => (
    <InvoiceStatusWidget
      countLabel={(count) => `${count} invoices`}
      statuses={[
        { count: 12, id: 'paid', label: 'Paid', tone: 'success', value: 6000 },
        { count: 3, id: 'due', label: 'Due', tone: 'warning', value: 3000 },
        {
          count: 1,
          id: 'late',
          label: 'Overdue',
          tone: 'destructive',
          value: 1000,
        },
      ]}
      title="Receivables"
      totalLabel="Outstanding"
    />
  ),
  play: async ({ canvasElement }) => {
    const widget = region(canvasElement, 'Receivables')
    await expect(widget.textContent).toContain('Outstanding')
    await expect(widget.textContent).toContain('$10,000.00')
    await expect(widget.textContent).toContain('Paid: 60.00%')
    await expect(widget.textContent).toContain('Overdue: 10.00%')
    await expect(widget.textContent).toContain('12 invoices')
    await expect(
      canvasElement.querySelector(
        '[data-slot="invoice-status-item"][data-tone="warning"]',
      )?.textContent,
    ).toContain('$3,000.00')
  },
}
