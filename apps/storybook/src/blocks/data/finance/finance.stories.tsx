import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  Finance,
  type FinanceContext,
  type FinanceEntry,
  type FinanceProps,
  financeContexts,
  financeKindDirection,
  financeSituations,
  financeViews,
} from '@tc96/ui/blocks/data/finance'
import { propertyLabels } from '@tc96/ui/lib/vocabulary'
import {
  type CollectionDefinition,
  type CollectionState,
  extendCollection,
  initialCollectionState,
} from '@tc96/ui/patterns/collection/core'
import { useEffect, useState } from 'react'
import { expect, fn, screen, userEvent, waitFor, within } from 'storybook/test'
import { metaComponent } from '../../../test-utils/meta-component.ts'
import { mountsOnce } from '../../../test-utils/mounts-once.tsx'
import {
  expectBulkActionsDisabled,
  expectRecordsStayWhileReloading,
  reloadingA11y,
} from '../../../test-utils/reloading.ts'
import { entryCountsOf } from './fixtures/dataset.ts'
import { fintechDataset } from './fixtures/fintech.ts'
import { lawtechDataset } from './fixtures/lawtech.ts'

const { accounts, cases, categories, clients, entries, owners } = lawtechDataset

const meta = {
  args: {
    accounts,
    catalogs: { cases, clients, owners },
    categories,
    context: 'entries',
    counts: entryCountsOf(entries),
    onAction: fn(),
    onStateChange: fn(),
    pageCount: 3,
    pageSize: 10,
    records: entries.slice(0, 10),
    total: entries.length,
  },
  component: metaComponent<FinanceProps>(Finance),
  parameters: { layout: 'padded' },
  render: (args) => <Finance {...args} />,
  title: 'Blocks/Data/Finance',
} satisfies Meta<FinanceProps>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  name: 'Finance',
}

export const Receivables: Story = {
  args: {
    context: 'receivables',
    records: lawtechDataset.receivables,
    total: lawtechDataset.receivables.length,
  },
  name: 'Cobrança',
}

export const ClientMoney: Story = {
  args: {
    context: 'clientMoney',
    records: lawtechDataset.clientBalances,
    total: lawtechDataset.clientBalances.length,
  },
  name: 'Valores de clientes',
}

export const PaymentHistory: Story = {
  args: {
    context: 'payments',
    records: fintechDataset.payments,
    total: fintechDataset.payments.length,
  },
  name: 'Histórico de pagamentos',
}

const statementArgs = {
  accounts: fintechDataset.accounts,
  catalogs: { periods: fintechDataset.periods },
  context: 'statement',
  defaultState: { filters: { account: 'itau' } },
  records: fintechDataset.statementLines,
  total: fintechDataset.statementLines.length,
} satisfies Story['args']

export const BankStatement: Story = {
  args: statementArgs,
  name: 'Extrato bancário',
}

const [firstEntry] = entries

export const Reloading: Story = {
  parameters: { a11y: reloadingA11y },
  args: { defaultState: { selectedIds: [firstEntry.id] }, pending: true },
  play: async ({ canvasElement }) => {
    await expectRecordsStayWhileReloading(
      canvasElement,
      firstEntry.title,
      'Carregando lançamentos',
    )
    await expectBulkActionsDisabled(
      canvasElement,
      'Ações dos lançamentos selecionados',
      'Limpar seleção',
    )
  },
  tags: ['!dev', '!autodocs'],
}

export const PayOffersNoCardForAnInflow: Story = {
  args: { defaultState: { selectedIds: [firstEntry.id] } },
  play: async ({ canvasElement }) => {
    const bar = await within(canvasElement).findByRole('toolbar', {
      name: 'Ações dos lançamentos selecionados',
    })
    await userEvent.click(within(bar).getByRole('button', { name: /Pagar/ }))
    const choices = within(await screen.findByRole('menu'))
    await expect(choices.getByText('Itaú PJ')).toBeVisible()
    await expect(choices.queryByText('Cartão corporativo')).toBeNull()
    await userEvent.keyboard('{Escape}')
  },
  tags: ['!dev', '!autodocs'],
}

const [openLine, openingLine] = [
  fintechDataset.statementLines.find((line) => line.entryId !== null),
  fintechDataset.statementLines.find((line) => line.entryId === null),
]

export const StatementOpensTheEntry: Story = {
  args: { ...statementArgs, onAction: fn() },
  play: async ({ args, canvasElement }) => {
    if (!openLine?.entryId || !openingLine) throw new Error('Fixture changed')
    const canvas = within(canvasElement)
    await expect(
      canvas.queryByRole('button', { name: `Abrir ${openingLine.title}` }),
    ).toBeNull()
    await userEvent.click(
      canvas.getByRole('button', { name: `Abrir ${openLine.title}` }),
    )
    await expect(args.onAction).toHaveBeenCalledWith({
      id: openLine.entryId,
      type: 'open',
    })
  },
  tags: ['!dev', '!autodocs'],
}

export const GroupsRowsInStatusOrder: Story = {
  args: { defaultState: { groupBy: 'stage' } },
  play: async ({ canvasElement }) => {
    const rank = ({ situation }: (typeof entries)[number]) =>
      financeSituations.indexOf(situation)
    const expected = entries
      .slice(0, 10)
      .sort((a, b) => rank(a) - rank(b))
      .map(({ title }) => `Abrir ${title}`)
    const opens = await within(canvasElement).findAllByRole('button', {
      name: /^Abrir /,
    })
    await expect(opens).toHaveLength(expected.length)
    for (const [index, button] of opens.entries()) {
      await expect(button).toHaveAccessibleName(expected[index])
    }
  },
  tags: ['!dev', '!autodocs'],
}

export const MountsOnceInTheTable: Story = {
  args: {},
  ...mountsOnce(
    { pending: true, records: [], total: 0 },
    {
      footer: true,
      mode: 'table',
      recordText: firstEntry.title,
    },
  ),
}

const extendedEntries = extendCollection(financeViews.entries, {
  remove: { columns: ['case'] },
  change: { defaults: { sort: { id: 'amount', direction: 'desc' } } },
  add: {
    filters: { client: { options: 'clients', icon: 'client' } },
    labels: {
      filters: { client: propertyLabels.client },
      anyValue: { client: 'Todos' },
    },
  },
})

type EntrySort = CollectionState['sort']

const signedCents = (entry: FinanceEntry) => {
  const direction = financeKindDirection[entry.kind]
  if (direction === 'none') return entry.amountCents
  const cents = Math.abs(entry.amountCents)
  return direction === 'in' ? cents : -cents
}

const entrySortKeys: Record<string, (entry: FinanceEntry) => number | string> =
  {
    amount: signedCents,
    client: (entry) =>
      lawtechDataset.clients.find((client) => client.id === entry.clientId)
        ?.label ?? '',
    due: (entry) => entry.dueOn,
    updated: (entry) => entry.updatedAt ?? '',
  }

function sortEntries(records: readonly FinanceEntry[], sort: EntrySort) {
  const key = sort ? entrySortKeys[sort.id] : undefined
  if (!sort || !key) return records
  const sign = sort.direction === 'desc' ? -1 : 1
  return [...records].sort((a, b) => {
    const [x, y] = [key(a), key(b)]
    return (
      sign *
      (typeof x === 'number' && typeof y === 'number'
        ? x - y
        : String(x).localeCompare(String(y), 'pt-BR'))
    )
  })
}

const firstPage = entries.slice(0, 10)

const rowTitles = async (canvasElement: HTMLElement) =>
  (
    await within(canvasElement).findAllByRole('button', { name: /^Abrir / })
  ).map((button) => button.getAttribute('aria-label')?.slice('Abrir '.length))

const titlesBy = (sort: NonNullable<EntrySort>) =>
  sortEntries(firstPage, sort).map(({ title }) => title)

const closeMenus = async () => {
  while (screen.queryAllByRole('menu').length > 0) {
    const open = screen.queryAllByRole('menu').length
    await userEvent.keyboard('{Escape}')
    await waitFor(() =>
      expect(screen.queryAllByRole('menu').length).toBeLessThan(open),
    )
  }
}

const openDisplayMenu = async (canvasElement: HTMLElement) => {
  await userEvent.click(
    within(canvasElement).getByRole('button', { name: /^Exibição/ }),
  )
  return within(await screen.findByRole('menu'))
}

const sortTrigger = (menu: ReturnType<typeof within>) =>
  menu.getByRole('menuitem', { name: /^Ordenação / })

const filteredBy = (menu: ReturnType<typeof within>) =>
  within(menu.getByRole('group', { name: 'Filtrado por' }))

const headerTexts = (canvasElement: HTMLElement) =>
  within(canvasElement)
    .queryAllByRole('columnheader')
    .map((header) => header.textContent?.trim())

const expectExtendedSort = async (canvasElement: HTMLElement) => {
  await expect(await rowTitles(canvasElement)).toEqual(
    titlesBy({ id: 'amount', direction: 'desc' }),
  )
  await expect(headerTexts(canvasElement)).not.toContain('Caso ou processo')
  await expect(headerTexts(canvasElement)).toContain('Valor')

  const menu = await openDisplayMenu(canvasElement)
  await expect(sortTrigger(menu)).toHaveAccessibleName('Ordenação Valor')
  await expect(
    menu.getByRole('menuitemcheckbox', { name: 'Ordem decrescente' }),
  ).toBeChecked()
  await expect(
    filteredBy(menu).getByRole('menuitem', { name: 'Cliente Todos' }),
  ).toBeVisible()
  return menu
}

export const ExtendedDefinition: Story = {
  argTypes: { context: { control: false } },
  args: {
    records: lawtechDataset.entries.slice(0, 10),
    total: lawtechDataset.entries.length,
  },
  parameters: { docs: { source: { inlineLimit: 1200 } } },
  render: (args) => {
    const [sort, setSort] = useState(
      () => initialCollectionState(extendedEntries).sort,
    )
    return (
      <Finance
        accounts={lawtechDataset.accounts}
        catalogs={{
          cases: lawtechDataset.cases,
          clients: lawtechDataset.clients,
          owners: lawtechDataset.owners,
        }}
        categories={lawtechDataset.categories}
        context="entries"
        counts={entryCountsOf(lawtechDataset.entries)}
        definition={extendedEntries}
        onAction={args.onAction}
        onStateChange={(state) => setSort(state.sort)}
        pageCount={args.pageCount}
        pageSize={args.pageSize}
        records={sortEntries(args.records as FinanceEntry[], sort)}
        total={args.total}
      />
    )
  },
  play: async ({ canvasElement }) => {
    await expectExtendedSort(canvasElement)
    await closeMenus()
  },
}

export const ExtendedDefinitionReorders: Story = {
  ...ExtendedDefinition,
  play: async ({ canvasElement }) => {
    const menu = await expectExtendedSort(canvasElement)
    await userEvent.click(
      menu.getByRole('menuitemcheckbox', { name: 'Ordem decrescente' }),
    )
    await closeMenus()
    await waitFor(async () =>
      expect(await rowTitles(canvasElement)).toEqual(
        titlesBy({ id: 'amount', direction: 'asc' }),
      ),
    )

    const again = await openDisplayMenu(canvasElement)
    await userEvent.click(sortTrigger(again))
    await userEvent.click(
      await screen.findByRole('menuitemradio', { name: 'Vencimento' }),
    )
    await closeMenus()
    await waitFor(async () =>
      expect(await rowTitles(canvasElement)).toEqual(
        titlesBy({ id: 'due', direction: 'asc' }),
      ),
    )
  },
  tags: ['!dev', '!autodocs'],
}

const extendedPerContext: Record<
  FinanceContext,
  { readonly column: string; readonly sort: string; readonly addSort?: true }
> = {
  clientMoney: { column: 'balance', sort: 'title' },
  entries: { column: 'case', sort: 'amount' },
  payments: { column: 'method', sort: 'amount' },
  receivables: { column: 'installment', sort: 'amount' },
  statement: { addSort: true, column: 'category', sort: 'amount' },
}

const extendView = extendCollection as unknown as (
  view: CollectionDefinition,
  extension: object,
) => CollectionDefinition

const extendedViews = Object.fromEntries(
  financeContexts.map((context) => {
    const { addSort, column, sort } = extendedPerContext[context]
    return [
      context,
      extendView(financeViews[context], {
        remove: { columns: [column] },
        change: { defaults: { sort: { id: sort, direction: 'desc' } } },
        add: {
          filters: { review: { options: ['toReview', 'reviewed'] } },
          ...(addSort && { sorts: [sort] }),
          labels: {
            filters: { review: 'Revisão' },
            options: {
              review: { reviewed: 'Revisado', toReview: 'A revisar' },
            },
            ...(addSort && { sorts: { [sort]: 'Valor' } }),
          },
        },
      }),
    ]
  }),
) as unknown as Record<FinanceContext, CollectionDefinition>

const contextArgs: Record<FinanceContext, Partial<FinanceProps>> = {
  clientMoney: { records: lawtechDataset.clientBalances },
  entries: { counts: entryCountsOf(entries), records: firstPage },
  payments: { records: fintechDataset.payments },
  receivables: { records: lawtechDataset.receivables },
  statement: {
    accounts: fintechDataset.accounts,
    catalogs: { periods: fintechDataset.periods },
    defaultState: { filters: { account: 'itau' } },
    records: fintechDataset.statementLines,
  },
}

const labelOf = (
  labels: Readonly<Record<string, string>> | undefined,
  id: string,
) => labels?.[id] ?? id

export const ExtendedInEveryContext: Story = {
  render: function ExtendedInEveryContext(args) {
    const [context, setContext] = useState<FinanceContext>(args.context)
    useEffect(() => setContext(args.context), [args.context])
    const own = contextArgs[context]
    return (
      <div className="grid gap-4">
        <label className="flex items-center gap-2 text-sm">
          Contexto
          <select
            onChange={(event) =>
              setContext(event.target.value as FinanceContext)
            }
            value={context}
          >
            {financeContexts.map((id) => (
              <option key={id} value={id}>
                {id}
              </option>
            ))}
          </select>
        </label>
        <Finance
          {...({
            accounts: args.accounts,
            catalogs: args.catalogs,
            categories: args.categories,
            onAction: args.onAction,
            onStateChange: args.onStateChange,
            ...own,
            context,
            definition: extendedViews[context],
            total: own.records?.length ?? 0,
          } as unknown as FinanceProps)}
        />
      </div>
    )
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    for (const context of financeContexts) {
      await userEvent.selectOptions(
        canvas.getByRole('combobox', { name: 'Contexto' }),
        context,
      )
      const { addSort, column, sort } = extendedPerContext[context]
      const { labels } = financeViews[context] as CollectionDefinition
      await waitFor(() =>
        expect(headerTexts(canvasElement)).toContain(
          labelOf(labels.columns, 'title'),
        ),
      )
      await expect(headerTexts(canvasElement)).not.toContain(
        labelOf(labels.columns, column),
      )

      const menu = await openDisplayMenu(canvasElement)
      await expect(sortTrigger(menu)).toHaveAccessibleName(
        `Ordenação ${addSort ? 'Valor' : labelOf(labels.sorts, sort)}`,
      )
      await expect(
        menu.getByRole('menuitemcheckbox', { name: 'Ordem decrescente' }),
      ).toBeChecked()
      await expect(
        filteredBy(menu).getByRole('menuitem', { name: /^Revisão/ }),
      ).toBeVisible()
      await closeMenus()
    }
  },
  tags: ['!dev', '!autodocs'],
}

const withUnknownColumn = extendCollection(financeViews.entries, {
  add: { columns: [{ id: 'extra' }], labels: { columns: { extra: 'Extra' } } },
})

const cellsUnder = (canvasElement: HTMLElement, header: string) => {
  const canvas = within(canvasElement)
  const index = canvas
    .getAllByRole('columnheader')
    .findIndex((cell) => cell.textContent?.trim() === header)
  return canvas
    .getAllByRole('row')
    .slice(1)
    .map((row) => row.children[index])
}

export const UnknownColumnDrawsNothing: Story = {
  args: {
    defaultState: {
      visibleColumns: [
        ...financeViews.entries.defaults.visibleColumns,
        'extra',
      ],
    },
    definition: withUnknownColumn,
  } as never,
  play: async ({ canvasElement }) => {
    await expect(await rowTitles(canvasElement)).toHaveLength(firstPage.length)
    await expect(headerTexts(canvasElement)).toContain('Extra')
    const extra = cellsUnder(canvasElement, 'Extra')
    await expect(extra).toHaveLength(firstPage.length)
    for (const cell of extra) await expect(cell).toHaveTextContent(/^$/)
    const cases = cellsUnder(canvasElement, 'Caso ou processo')
    await expect(cases.some((cell) => cell?.textContent !== '')).toBe(true)
  },
  tags: ['!dev', '!autodocs'],
}
