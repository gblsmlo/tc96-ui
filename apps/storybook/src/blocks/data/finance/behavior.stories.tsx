import type { Meta, StoryObj } from '@storybook/react-vite'
import { Finance, type FinanceAccount } from '@tc96/ui/blocks/data/finance'
import { expect, fn, screen, userEvent, waitFor, within } from 'storybook/test'
import { financeLayoutMeta } from './finance-layout-meta.tsx'
import type { ComposedFinance } from './finance-layouts.tsx'
import { lawtechDataset } from './fixtures/lawtech.ts'

const meta = {
  ...financeLayoutMeta,
  args: {
    ...financeLayoutMeta.args,
    dataset: lawtechDataset,
    paginated: false,
    savedViews: false,
  },
  tags: ['!autodocs'],
  title: 'Blocks/Data/Finance/Behavior',
} satisfies Meta<typeof ComposedFinance>

export default meta

type Story = StoryObj<typeof meta>

const entryColumns = [
  'kind',
  'feeType',
  'client',
  'owner',
  'account',
  'due',
  'amount',
  'situation',
]

const rowOf = async (canvasElement: HTMLElement, title: string) => {
  const cell = await within(canvasElement).findByText(title)
  const row = cell.closest('tr')
  if (!row) throw new Error(`No row for ${title}`)
  return within(row)
}

const closePopup = async () => {
  await userEvent.keyboard('{Escape}')
  await waitFor(() => expect(screen.queryByRole('listbox')).toBeNull())
}

const optionNames = async () =>
  within(await screen.findByRole('listbox'))
    .getAllByRole('option')
    .map((option) => option.textContent)

export const EntryStatusChangeReportsTheRecordAndTheStatus: Story = {
  args: {
    context: 'entries',
    onStageChange: fn(),
    visibleColumns: entryColumns,
  },
  play: async ({ args, canvasElement }) => {
    const row = await rowOf(canvasElement, 'Custas de distribuição')

    await userEvent.click(
      row.getByRole('combobox', { name: 'Status: Em aberto' }),
    )
    await userEvent.click(await screen.findByRole('option', { name: 'Pago' }))

    await expect(args.onStageChange).toHaveBeenCalledTimes(1)
    await expect(args.onStageChange).toHaveBeenCalledWith('lanc-102', 'settled')
    await waitFor(() =>
      expect(row.getByRole('combobox', { name: 'Status: Pago' })).toBeVisible(),
    )
  },
}

export const EntryStatusIsReadOnlyWithoutThePermissionOrTheCallback: Story = {
  args: {
    context: 'entries',
    onStageChange: fn(),
    visibleColumns: entryColumns,
  },
  play: async ({ args, canvasElement }) => {
    const locked = await rowOf(
      canvasElement,
      'Mensalidade da consultoria societária',
    )
    const status = locked.getByRole('img', { name: 'Status: Em aberto' })

    await userEvent.click(status, { pointerEventsCheck: 0 })
    await expect(screen.queryByRole('listbox')).toBeNull()
    await expect(locked.queryByRole('combobox', { name: /^Status/ })).toBeNull()
    await expect(args.onStageChange).not.toHaveBeenCalled()
    await expect(
      locked.getByRole('combobox', { name: 'Conta (Banco): Itaú PJ' }),
    ).toBeVisible()
  },
}

export const EntryStatusIsEditableWithTheStatusPermissionAlone: Story = {
  args: {
    context: 'entries',
    onStageChange: fn(),
    visibleColumns: entryColumns,
  },
  play: async ({ args, canvasElement }) => {
    const row = await rowOf(canvasElement, 'Honorários de sucumbência')

    await userEvent.click(
      row.getByRole('combobox', { name: 'Status: Renegociado' }),
    )
    await userEvent.click(
      await screen.findByRole('option', { name: 'Cancelado' }),
    )

    await expect(args.onStageChange).toHaveBeenCalledTimes(1)
    await expect(args.onStageChange).toHaveBeenCalledWith(
      'lanc-107',
      'canceled',
    )
    await expect(row.queryByRole('combobox', { name: /^Conta/ })).toBeNull()
  },
}

export const EntryStatusIsReadOnlyWithoutTheCallback: Story = {
  args: { context: 'entries', editable: false, visibleColumns: entryColumns },
  play: async ({ canvasElement }) => {
    const row = await rowOf(canvasElement, 'Custas de distribuição')

    await expect(
      row.getByRole('img', { name: 'Status: Em aberto' }),
    ).toBeVisible()
    await userEvent.click(row.getByRole('img', { name: 'Status: Em aberto' }), {
      pointerEventsCheck: 0,
    })
    await expect(screen.queryByRole('listbox')).toBeNull()
    await expect(row.queryByRole('combobox', { name: /^Status/ })).toBeNull()
  },
}

export const OverdueIsShownButNeverOffered: Story = {
  args: { context: 'entries', visibleColumns: entryColumns },
  play: async ({ canvasElement }) => {
    const open = await rowOf(canvasElement, 'Custas de distribuição')
    await userEvent.click(
      open.getByRole('combobox', { name: 'Status: Em aberto' }),
    )
    await expect(await optionNames()).toEqual([
      'Em aberto',
      'Pago',
      'Renegociado',
      'Cancelado',
    ])
    await closePopup()

    const overdue = await rowOf(
      canvasElement,
      'Honorários contratuais de novembro',
    )
    await userEvent.click(
      overdue.getByRole('combobox', { name: 'Status: Vencido' }),
    )
    await expect(await optionNames()).toContain('Vencido')
    await closePopup()
  },
}

export const OverdueEntryCanOnlyBePaidRenegotiatedOrCanceled: Story = {
  args: { context: 'entries', visibleColumns: entryColumns },
  play: async ({ canvasElement }) => {
    const overdue = await rowOf(
      canvasElement,
      'Honorários contratuais de novembro',
    )
    await userEvent.click(
      overdue.getByRole('combobox', { name: 'Status: Vencido' }),
    )

    await expect(
      (await optionNames()).filter((name) => name !== 'Vencido'),
    ).toEqual(['Pago', 'Renegociado', 'Cancelado'])
    await closePopup()
  },
}

export const PaymentStatusChangeReportsTheRecordAndTheStatus: Story = {
  args: { context: 'payments', onStageChange: fn() },
  play: async ({ args, canvasElement }) => {
    const row = await rowOf(canvasElement, 'Boleto da primeira parcela')

    await userEvent.click(
      row.getByRole('combobox', { name: 'Status: Pendente' }),
    )
    await userEvent.click(
      await screen.findByRole('option', { name: 'Estornado' }),
    )

    await expect(args.onStageChange).toHaveBeenCalledTimes(1)
    await expect(args.onStageChange).toHaveBeenCalledWith('pag-302', 'refunded')
  },
}

export const PaymentFailedIsShownButNeverOffered: Story = {
  args: { context: 'payments', onStageChange: fn() },
  play: async ({ args, canvasElement }) => {
    const pending = await rowOf(canvasElement, 'Boleto da primeira parcela')
    await userEvent.click(
      pending.getByRole('combobox', { name: 'Status: Pendente' }),
    )
    await expect(await optionNames()).toEqual(['Pago', 'Pendente', 'Estornado'])
    await closePopup()

    const failed = await rowOf(
      canvasElement,
      'Cartão das custas de distribuição',
    )
    await userEvent.click(
      failed.getByRole('combobox', { name: 'Status: Falhou' }),
    )
    await expect(await optionNames()).toContain('Falhou')
    await closePopup()
    await expect(args.onStageChange).not.toHaveBeenCalled()
  },
}

export const PaymentStatusIsReadOnlyWithoutThePermission: Story = {
  args: { context: 'payments', onStageChange: fn() },
  play: async ({ canvasElement }) => {
    const row = await rowOf(canvasElement, 'Cartão da consulta de inventário')

    await expect(
      row.getByRole('img', { name: 'Status: Estornado' }),
    ).toBeVisible()
    await expect(row.queryByRole('combobox', { name: /^Status/ })).toBeNull()
  },
}

export const ChargeStatusChangeReportsTheRecordAndTheStatus: Story = {
  args: { context: 'receivables', onStageChange: fn() },
  play: async ({ args, canvasElement }) => {
    const row = await rowOf(canvasElement, 'Moinho Santa Clara Ltda.')

    await userEvent.click(
      row.getByRole('combobox', { name: 'Cobrança: Ativa' }),
    )
    await userEvent.click(await screen.findByRole('option', { name: 'Paga' }))

    await expect(args.onStageChange).toHaveBeenCalledTimes(1)
    await expect(args.onStageChange).toHaveBeenCalledWith('parcela-101', 'paid')
  },
}

export const ChargeSetByTheProviderIsShownButNeverOffered: Story = {
  args: { context: 'receivables', onStageChange: fn() },
  play: async ({ canvasElement }) => {
    const active = await rowOf(canvasElement, 'Moinho Santa Clara Ltda.')
    await userEvent.click(
      active.getByRole('combobox', { name: 'Cobrança: Ativa' }),
    )
    await expect(await optionNames()).toEqual(['Ativa', 'Paga', 'Cancelado'])
    await closePopup()

    const mismatch = await rowOf(canvasElement, 'Orion Tecnologia Ltda.')
    await userEvent.click(
      mismatch.getByRole('combobox', { name: 'Cobrança: Valor divergente' }),
    )
    await expect(await optionNames()).toContain('Valor divergente')
    await closePopup()
  },
}

export const ReceivableWithoutChargeOffersNothing: Story = {
  args: { context: 'receivables', onStageChange: fn() },
  play: async ({ canvasElement }) => {
    const row = await rowOf(canvasElement, 'Clínica Vida Plena')

    await expect(row.getByText('Sem cobrança')).toBeVisible()
    await expect(row.queryByRole('combobox', { name: /^Cobrança/ })).toBeNull()
  },
}

export const CardAccountIsNotOfferedForAnInflowEntry: Story = {
  args: {
    context: 'entries',
    onAccountChange: fn(),
    visibleColumns: entryColumns,
  },
  play: async ({ args, canvasElement }) => {
    const row = await rowOf(
      canvasElement,
      'Mensalidade da consultoria societária',
    )

    await userEvent.click(
      row.getByRole('combobox', { name: 'Conta (Banco): Itaú PJ' }),
    )
    await expect(
      await screen.findByRole('option', { name: /Caixa do escritório/ }),
    ).toBeVisible()
    await expect(
      screen.queryByRole('option', { name: /Cartão corporativo/ }),
    ).toBeNull()
    await closePopup()
    await expect(args.onAccountChange).not.toHaveBeenCalled()
  },
}

export const CardAccountIsOfferedForAnOutflowEntry: Story = {
  args: {
    context: 'entries',
    onAccountChange: fn(),
    visibleColumns: entryColumns,
  },
  play: async ({ args, canvasElement }) => {
    const row = await rowOf(canvasElement, 'Custas de distribuição')

    await userEvent.click(
      row.getByRole('combobox', { name: 'Conta (Banco): Banco do Brasil' }),
    )
    await userEvent.click(
      await screen.findByRole('option', { name: /Cartão corporativo/ }),
    )

    await expect(args.onAccountChange).toHaveBeenCalledTimes(1)
    await expect(args.onAccountChange).toHaveBeenCalledWith(
      'lanc-102',
      'cartao',
    )
  },
}

export const AccountTypeIsNamedInTheOptionsAndOnTheTrigger: Story = {
  args: { context: 'entries', visibleColumns: entryColumns },
  play: async ({ canvasElement }) => {
    const row = await rowOf(canvasElement, 'Assinatura de jurisprudência')
    await userEvent.click(
      row.getByRole('combobox', {
        name: 'Conta (Cartão de crédito): Cartão corporativo',
      }),
    )

    const list = within(await screen.findByRole('listbox'))
    await expect(
      list.getByRole('option', {
        name: 'Cartão de crédito Cartão corporativo',
      }),
    ).toBeVisible()
    await expect(
      list.getByRole('option', { name: 'Caixa Caixa do escritório' }),
    ).toBeVisible()
    await expect(
      list.getByRole('option', { name: 'Banco Banco do Brasil' }),
    ).toBeVisible()
    await closePopup()
  },
}

export const TransferNamesTheTypeOfBothAccounts: Story = {
  args: { context: 'entries', visibleColumns: entryColumns },
  play: async ({ canvasElement }) => {
    const row = await rowOf(canvasElement, 'Pagamento da fatura')
    const transfer = within(
      row.getByRole('group', { name: 'Itaú PJ → Cartão corporativo' }),
    )

    await expect(transfer.getByRole('img', { name: 'Banco' })).toBeVisible()
    await expect(
      transfer.getByRole('img', { name: 'Cartão de crédito' }),
    ).toBeVisible()
  },
}

export const StatementCounterpartAccountNamesItsType: Story = {
  args: {
    context: 'statement',
    visibleColumns: ['day', 'kind', 'counterpartAccount', 'amount'],
  },
  play: async ({ canvasElement }) => {
    const row = await rowOf(canvasElement, 'Pagamento da fatura')

    await expect(row.getByText('Cartão corporativo')).toBeVisible()
    await expect(
      row.getByRole('img', { name: 'Cartão de crédito' }),
    ).toBeVisible()
    const cash = await rowOf(canvasElement, 'Transferência para o caixa')
    await expect(cash.getByRole('img', { name: 'Caixa' })).toBeVisible()
  },
}

const untypedAccount = {
  id: 'sem-tipo',
  label: 'Conta sem tipo',
} as unknown as FinanceAccount

const untypedDataset = {
  ...lawtechDataset,
  accounts: [...lawtechDataset.accounts, untypedAccount],
  entries: lawtechDataset.entries.map((entry) =>
    entry.id === 'lanc-102' ? { ...entry, accountId: 'sem-tipo' } : entry,
  ),
}

export const AccountWithoutTypeIsNamedOutra: Story = {
  args: {
    context: 'entries',
    dataset: untypedDataset,
    visibleColumns: entryColumns,
  },
  play: async ({ canvasElement }) => {
    const row = await rowOf(canvasElement, 'Custas de distribuição')
    await userEvent.click(
      row.getByRole('combobox', { name: 'Conta (Outra): Conta sem tipo' }),
    )

    await expect(
      await screen.findByRole('option', { name: 'Outra Conta sem tipo' }),
    ).toBeVisible()
    await closePopup()
  },
}

export const InflowEntryAlreadyOnTheCardKeepsItsAccount: Story = {
  args: { context: 'entries', visibleColumns: entryColumns },
  play: async ({ canvasElement }) => {
    const row = await rowOf(
      canvasElement,
      'Estorno da assinatura de jurisprudência',
    )
    await userEvent.click(
      row.getByRole('combobox', {
        name: 'Conta (Cartão de crédito): Cartão corporativo',
      }),
    )

    await expect(
      await screen.findByRole('option', { name: /Cartão corporativo/ }),
    ).toBeVisible()
    await expect(
      screen.getByRole('option', { name: /Caixa do escritório/ }),
    ).toBeVisible()
    await closePopup()
  },
}

const openSettleAccounts = async (
  canvasElement: HTMLElement,
  titles: readonly string[],
) => {
  const canvas = within(canvasElement)
  for (const title of titles)
    await userEvent.click(
      await canvas.findByRole('checkbox', { name: `Selecionar ${title}` }),
    )
  const bar = within(
    await canvas.findByRole('toolbar', {
      name: 'Ações dos lançamentos selecionados',
    }),
  )
  await userEvent.click(bar.getByRole('button', { name: 'Pagar' }))
}

export const BulkSettleDoesNotOfferTheCardWithAnInflowSelected: Story = {
  args: { context: 'entries', onBulkSettle: fn() },
  play: async ({ args, canvasElement }) => {
    await openSettleAccounts(canvasElement, [
      'Custas de distribuição',
      'Mensalidade da consultoria societária',
    ])
    const menu = await screen.findByRole('menu')

    await expect(
      within(menu).getByRole('menuitem', { name: /Itaú PJ/ }),
    ).toBeVisible()
    await expect(
      within(menu).queryByRole('menuitem', { name: /Cartão corporativo/ }),
    ).toBeNull()
    await expect(args.onBulkSettle).not.toHaveBeenCalled()
  },
}

export const BulkSettleOffersTheCardForAnOutflowSelection: Story = {
  args: { context: 'entries', onBulkSettle: fn() },
  play: async ({ args, canvasElement }) => {
    await openSettleAccounts(canvasElement, [
      'Custas de distribuição',
      'Aluguel do escritório de dezembro',
    ])
    await userEvent.click(
      await screen.findByRole('menuitem', { name: /Cartão corporativo/ }),
    )

    await expect(args.onBulkSettle).toHaveBeenCalledTimes(1)
    await expect(args.onBulkSettle).toHaveBeenCalledWith(
      ['lanc-102', 'lanc-110'],
      'cartao',
    )
  },
}

const linkedViewSelect = fn()

const entriesLinkedViews = [
  { id: 'entries:all', label: 'Todos' },
  { id: 'entries:receivable', label: 'A receber' },
  { id: 'entries:payable', label: 'A pagar' },
  { id: 'entries:settled', label: 'Pago' },
]

export const EntriesOfferThePaidView: Story = {
  play: async ({ args, canvasElement }) => {
    await userEvent.click(
      await within(canvasElement).findByRole('button', { name: 'Todos' }),
    )
    await userEvent.click(await screen.findByRole('button', { name: 'Pago' }))
    await expect(args.onViewChange).toHaveBeenCalledWith('settled')
  },
  render: (args) => (
    <div className="p-6">
      <Finance
        context="entries"
        onViewChange={args.onViewChange}
        records={lawtechDataset.entries}
      />
    </div>
  ),
}

export const LinkedViewsJoinTheSwitcherInTheGivenOrder: Story = {
  play: async ({ canvasElement }) => {
    linkedViewSelect.mockClear()
    await userEvent.click(
      await within(canvasElement).findByRole('button', { name: 'A cobrar' }),
    )
    const list = await screen.findByRole('group', { name: 'Visões' })
    await expect(
      within(list)
        .getAllByRole('button')
        .map((item) => item.textContent),
    ).toEqual(['Todos', 'A cobrar', 'A receber', 'A pagar', 'Pago'])
    await userEvent.click(within(list).getByRole('button', { name: 'A pagar' }))
    await expect(linkedViewSelect).toHaveBeenCalledWith('entries:payable')
  },
  render: () => (
    <div className="p-6">
      <Finance
        context="receivables"
        labels={{ contexts: { receivables: { views: { all: 'A cobrar' } } } }}
        linkedViews={entriesLinkedViews}
        onLinkedViewSelect={linkedViewSelect}
        records={lawtechDataset.receivables}
        viewOrder={[
          'entries:all',
          'all',
          'entries:receivable',
          'entries:payable',
          'entries:settled',
        ]}
      />
    </div>
  ),
}

export const LinkedViewIdMarksTheCurrentView: Story = {
  play: async ({ canvasElement }) => {
    await expect(
      await within(canvasElement).findByRole('button', { name: 'A cobrar' }),
    ).toBeVisible()
  },
  render: () => (
    <div className="p-6">
      <Finance
        context="entries"
        linkedViewId="collection"
        linkedViews={[{ id: 'collection', label: 'A cobrar' }]}
        records={lawtechDataset.entries}
      />
    </div>
  ),
}
