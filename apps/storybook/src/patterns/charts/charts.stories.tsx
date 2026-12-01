import type { Meta, StoryObj } from '@storybook/react-vite'
import { ScatterChart, type ScatterChartProps } from '@tc96/ui/patterns'
import { expect, fn, userEvent, waitFor, within } from 'storybook/test'
import {
  AccountScatterWithDetail,
  accountKey,
  formatAccount,
  monthlyRevenue,
  retention,
  seats,
  segment,
} from './charts-layouts.tsx'
import { type Account, accounts } from './fixtures/accounts'

const meta = {
  args: {
    ariaLabel: 'Account retention by monthly revenue',
    color: segment,
    colorLabel: 'Segment',
    data: accounts,
    formatTooltip: formatAccount,
    getKey: accountKey,
    height: 360,
    size: seats,
    x: monthlyRevenue,
    xLabel: 'Monthly revenue',
    y: retention,
    yLabel: 'Retention',
  },
  component: ScatterChart,
  parameters: { layout: 'padded' },
  title: 'Patterns/Charts',
} satisfies Meta<ScatterChartProps<Account>>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const DefaultTooltip: Story = {
  args: { formatTooltip: undefined },
}

export const WithDetailPanel: Story = {
  render: () => <AccountScatterWithDetail />,
}

export const Empty: Story = {
  args: { data: [] },
}

export const EqualSizes: Story = {
  args: { data: accounts.map((account) => ({ ...account, seats: 50 })) },
}

export const SingleSegment: Story = {
  args: {
    data: accounts.filter((account) => account.segment === 'Enterprise'),
  },
}

export const NamedByAriaLabel: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(
      await canvas.findByLabelText('Account retention by monthly revenue'),
    ).toBeInTheDocument()
  },
  tags: ['!dev', '!autodocs'],
}

export const FocusReturnsTheAccountRow: Story = {
  args: { onFocusChange: fn() },
  play: async ({ args, canvasElement }) => {
    const chart = within(canvasElement).getByLabelText(
      'Account retention by monthly revenue',
    )
    await userEvent.tab()
    await expect(chart).toHaveFocus()
    await userEvent.keyboard('{ArrowRight}')
    await waitFor(() => expect(args.onFocusChange).toHaveBeenCalled())
    const [focused] =
      (args.onFocusChange as ReturnType<typeof fn>).mock.lastCall ?? []
    await expect(accounts).toContain(focused)
  },
  tags: ['!dev', '!autodocs'],
}
