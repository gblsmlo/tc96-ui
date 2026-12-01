import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  StatsFinance,
  type StatsFinanceSummary,
} from '@tc96/ui/blocks/application/stats/finance'
import { expect, fn, userEvent, within } from 'storybook/test'
import { allAccountsSummary, oneAccountSummary } from './stats-finance-data.ts'

const meta = {
  parameters: { layout: 'padded' },
  tags: ['!autodocs'],
  title: 'Blocks/Application/Stats/Finance/Behavior',
} satisfies Meta

export default meta

type Story = StoryObj<typeof meta>

const cardOf = (region: HTMLElement, name: string) => {
  const heading = within(region).getByRole('heading', { name })
  const card = heading.closest('li')
  if (!card) throw new Error(`No card for ${name}`)
  return within(card)
}

export const StatementOfOneAccountNamesTheAccountAndTheDates: Story = {
  render: () => <StatsFinance summary={oneAccountSummary} />,
  play: async ({ canvasElement }) => {
    const region = await within(canvasElement).findByRole('list', {
      name: 'Resumo do extrato',
    })

    await expect(
      cardOf(region, 'Saldo inicial').getByText('Itaú PJ · em 01/11/2026'),
    ).toBeVisible()
    await expect(
      cardOf(region, 'Saldo final').getByText('Itaú PJ · em 30/11/2026'),
    ).toBeVisible()
  },
}

export const StatementOfOneAccountShowsTheReconciliation: Story = {
  render: () => <StatsFinance summary={oneAccountSummary} />,
  play: async ({ canvasElement }) => {
    const region = await within(canvasElement).findByRole('list', {
      name: 'Resumo do extrato',
    })
    const closing = cardOf(region, 'Saldo final')

    await expect(closing.getByText('Pendente')).toBeVisible()
    await expect(
      closing.getByText(
        'Há movimentações da conta Itaú PJ ainda não conferidas com o extrato do banco.',
      ),
    ).toBeInTheDocument()
    await expect(
      cardOf(region, 'Saldo inicial').queryByText('Pendente'),
    ).toBeNull()
  },
}

export const StatementOfAllAccountsSaysTheBalanceIsAggregated: Story = {
  render: () => (
    <StatsFinance
      summary={
        {
          ...allAccountsSummary,
          status: 'pending',
        } as unknown as StatsFinanceSummary
      }
    />
  ),
  play: async ({ canvasElement }) => {
    const region = await within(canvasElement).findByRole('list', {
      name: 'Resumo do extrato',
    })

    await expect(
      cardOf(region, 'Saldo inicial').getByText(
        'Saldo agregado · em 01/11/2026',
      ),
    ).toBeVisible()
    await expect(
      cardOf(region, 'Saldo final').getByText(
        'Saldo agregado das contas bancárias · em 30/11/2026',
      ),
    ).toBeVisible()
    await expect(within(region).queryByText('Pendente')).toBeNull()
  },
}

export const StatementOfOneAccountWithoutItsNameDoesNotSayAggregated: Story = {
  render: () => (
    <StatsFinance
      summary={
        {
          ...oneAccountSummary,
          account: undefined,
        } as unknown as StatsFinanceSummary
      }
    />
  ),
  play: async ({ canvasElement }) => {
    const region = await within(canvasElement).findByRole('list', {
      name: 'Resumo do extrato',
    })

    await expect(
      cardOf(region, 'Saldo inicial').getByText('em 01/11/2026'),
    ).toBeVisible()
    await expect(
      cardOf(region, 'Saldo final').getByText('em 30/11/2026'),
    ).toBeVisible()
    await expect(within(region).queryByText(/agregado/)).toBeNull()
  },
}

export const OutflowIsRedAndCarriesItsSign: Story = {
  render: () => <StatsFinance summary={oneAccountSummary} />,
  play: async ({ canvasElement }) => {
    const region = await within(canvasElement).findByRole('list', {
      name: 'Resumo do extrato',
    })
    const outflow = within(region).getByRole('region', { name: 'Saídas' })
    await expect(outflow).toHaveAttribute('data-direction', 'out')
    await expect(outflow).toHaveTextContent(/-R\$/)
    await expect(
      within(region).getByRole('region', { name: 'Entradas' }),
    ).toHaveTextContent(/\+R\$/)
  },
}

export const PendingShowsTheSkeleton: Story = {
  render: () => <StatsFinance pending summary={oneAccountSummary} />,
  play: async ({ canvasElement }) => {
    await expect(
      within(canvasElement).getByRole('status', {
        name: 'Carregando o resumo do extrato',
      }),
    ).toHaveAttribute('aria-busy', 'true')
    await expect(within(canvasElement).queryByText('Saldo inicial')).toBeNull()
  },
}

const retry = fn()

export const ErrorOffersARetry: Story = {
  render: () => (
    <StatsFinance error onRetry={retry} summary={oneAccountSummary} />
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(
      canvas.getByText('Não foi possível carregar o resumo do extrato'),
    ).toBeVisible()
    await userEvent.click(
      canvas.getByRole('button', { name: 'Tentar novamente' }),
    )
    await expect(retry).toHaveBeenCalledTimes(1)
  },
}
