import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  Legal,
  type LegalContext,
  type LegalMatter,
  type LegalProps,
  legalContexts,
  legalViews,
} from '@tc96/ui/blocks/data/legal'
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
import {
  clients,
  contracts,
  deadlineCounts,
  deadlines,
  fees,
  firmClients,
  matterCounts,
  matters,
  monitoringCounts,
  monitorings,
  owners,
  phases,
  publications,
  tags,
} from './fixtures/legal.ts'
import { legalOwners } from './fixtures/owners.ts'

const meta = {
  args: {
    catalogs: { clients, people: owners, phases, tags },
    context: 'matters',
    counts: matterCounts,
    onAction: fn(),
    onStateChange: fn(),
    pageCount: 1,
    pageSize: 25,
    records: matters,
    total: matters.length,
  },
  component: metaComponent<LegalProps>(Legal),
  parameters: { layout: 'padded' },
  render: (args) => <Legal {...args} />,
  title: 'Blocks/Data/Legal',
} satisfies Meta<LegalProps>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  name: 'Legal',
}

export const Deadlines: Story = {
  args: {
    context: 'deadlines',
    counts: deadlineCounts,
    records: deadlines,
    total: deadlines.length,
  },
}

export const Publications: Story = {
  args: {
    context: 'publications',
    records: publications,
    total: publications.length,
  },
}

export const Monitoring: Story = {
  args: {
    context: 'monitoring',
    counts: monitoringCounts,
    records: monitorings,
    total: monitorings.length,
  },
}

export const Contracts: Story = {
  args: {
    context: 'contracts',
    records: contracts,
    total: contracts.length,
  },
}

export const Fees: Story = {
  args: {
    context: 'fees',
    records: fees,
    total: fees.length,
  },
}

export const Clients: Story = {
  args: {
    context: 'clients',
    records: firmClients,
    total: firmClients.length,
  },
}

const [firstMatter] = matters

export const Reloading: Story = {
  parameters: { a11y: reloadingA11y },
  args: {
    defaultState: { selectedIds: [firstMatter.id] },
    pending: true,
  },
  play: async ({ canvasElement }) => {
    await expectRecordsStayWhileReloading(
      canvasElement,
      firstMatter.title,
      'Carregando processos',
    )
    await expectBulkActionsDisabled(
      canvasElement,
      'Ações dos processos selecionados',
      'Limpar seleção',
    )
  },
  tags: ['!dev', '!autodocs'],
}

export const CreatesTheKindOfTheView: Story = {
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement)
    await userEvent.click(
      canvas.getByRole('button', { name: 'Novo processo ou caso' }),
    )
    await userEvent.click(
      await screen.findByRole('menuitem', { name: /^Caso/ }),
    )
    await expect(args.onAction).toHaveBeenLastCalledWith({
      option: 'matter',
      type: 'create',
    })
  },
  tags: ['!dev', '!autodocs'],
}

const pendingArgs = { pending: true, records: [], total: 0 }

export const MountsOnceInTheTable: Story = {
  ...mountsOnce(pendingArgs, {
    footer: true,
    mode: 'table',
    recordText: firstMatter.title,
  }),
}

export const MountsOnceInTheKanban: Story = {
  args: { defaultState: { layout: 'kanban' } },
  ...mountsOnce(pendingArgs, {
    footer: false,
    mode: 'kanban',
    recordText: firstMatter.title,
  }),
}

const extendedMatters = extendCollection(legalViews.matters, {
  remove: { columns: ['number'] },
  change: { defaults: { sort: { id: 'title', direction: 'desc' } } },
  add: {
    filters: {
      area: {
        options: ['civil', 'consumer', 'corporate', 'labor', 'tax'],
        icon: 'area',
      },
    },
    labels: {
      filters: { area: 'Área' },
      options: { area: legalViews.matters.texts.areas },
      anyValue: { area: 'Todas' },
    },
  },
})

type MatterSort = CollectionState['sort']

const matterSortKeys: Record<string, (matter: LegalMatter) => string> = {
  owner: (matter) =>
    legalOwners.find((owner) => owner.id === matter.ownerId)?.label ?? '',
  phase: (matter) =>
    String(phases.findIndex((phase) => phase.id === matter.phaseId)).padStart(
      3,
      '0',
    ),
  recent: () => '',
  title: (matter) => matter.title,
}

function sortMatters(records: readonly LegalMatter[], sort: MatterSort) {
  const key = sort ? matterSortKeys[sort.id] : undefined
  if (!sort || !key) return records
  const sign = sort.direction === 'desc' ? -1 : 1
  return [...records].sort(
    (a, b) => sign * key(a).localeCompare(key(b), 'pt-BR'),
  )
}

const rowTitles = async (canvasElement: HTMLElement) =>
  (
    await within(canvasElement).findAllByRole('button', { name: /^Abrir / })
  ).map((button) => button.getAttribute('aria-label')?.slice('Abrir '.length))

const titlesBy = (sort: NonNullable<MatterSort>) =>
  sortMatters(matters, sort).map(({ title }) => title)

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
  menu.getByRole('menuitem', { name: /^Ordenar / })

const filteredBy = (menu: ReturnType<typeof within>) =>
  within(menu.getByRole('group', { name: 'Filtrado por' }))

const headerTexts = (canvasElement: HTMLElement) =>
  within(canvasElement)
    .queryAllByRole('columnheader')
    .map((header) => header.textContent?.trim())

const expectExtendedSort = async (canvasElement: HTMLElement) => {
  await expect(await rowTitles(canvasElement)).toEqual(
    titlesBy({ id: 'title', direction: 'desc' }),
  )
  await expect(headerTexts(canvasElement)).not.toContain('Número')
  await expect(headerTexts(canvasElement)).toContain('Título')

  const menu = await openDisplayMenu(canvasElement)
  await expect(sortTrigger(menu)).toHaveAccessibleName('Ordenar Título')
  await expect(
    menu.getByRole('menuitemcheckbox', { name: 'Ordem decrescente' }),
  ).toBeChecked()
  await expect(
    filteredBy(menu).getByRole('menuitem', { name: 'Área Todas' }),
  ).toBeVisible()
  return menu
}

export const ExtendedDefinition: Story = {
  argTypes: { context: { control: false } },
  parameters: { docs: { source: { inlineLimit: 400 } } },
  render: (args) => {
    const [sort, setSort] = useState(
      () => initialCollectionState(extendedMatters).sort,
    )
    return (
      <Legal
        catalogs={{ clients, people: legalOwners, phases, tags }}
        context="matters"
        counts={args.counts}
        definition={extendedMatters}
        onAction={args.onAction}
        onStateChange={(state) => setSort(state.sort)}
        pageCount={args.pageCount}
        pageSize={args.pageSize}
        records={sortMatters(args.records as LegalMatter[], sort)}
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
        titlesBy({ id: 'title', direction: 'asc' }),
      ),
    )

    const again = await openDisplayMenu(canvasElement)
    await userEvent.click(sortTrigger(again))
    await userEvent.click(
      await screen.findByRole('menuitemradio', { name: 'Responsável' }),
    )
    await closeMenus()
    await waitFor(async () =>
      expect(await rowTitles(canvasElement)).toEqual(
        titlesBy({ id: 'owner', direction: 'asc' }),
      ),
    )
  },
  tags: ['!dev', '!autodocs'],
}

const extendedPerContext: Record<
  LegalContext,
  { readonly column: string; readonly sort: string }
> = {
  clients: { column: 'owner', sort: 'since' },
  contracts: { column: 'code', sort: 'endsOn' },
  deadlines: { column: 'lawsuit', sort: 'fatalDate' },
  fees: { column: 'clients', sort: 'amount' },
  matters: { column: 'number', sort: 'title' },
  monitoring: { column: 'number', sort: 'lastChecked' },
  publications: { column: 'number', sort: 'availableOn' },
}

const extendView = extendCollection as unknown as (
  view: CollectionDefinition,
  extension: object,
) => CollectionDefinition

const extendedViews = Object.fromEntries(
  legalContexts.map((context) => {
    const { column, sort } = extendedPerContext[context]
    return [
      context,
      extendView(legalViews[context], {
        remove: { columns: [column] },
        change: { defaults: { sort: { id: sort, direction: 'desc' } } },
        add: {
          filters: { review: { options: ['toReview', 'reviewed'] } },
          labels: {
            filters: { review: 'Revisão' },
            options: {
              review: { reviewed: 'Revisado', toReview: 'A revisar' },
            },
          },
        },
      }),
    ]
  }),
) as unknown as Record<LegalContext, CollectionDefinition>

const contextRecords: Record<
  LegalContext,
  Pick<LegalProps, 'counts' | 'records'>
> = {
  clients: { records: firmClients },
  contracts: { records: contracts },
  deadlines: { counts: deadlineCounts, records: deadlines },
  fees: { records: fees },
  matters: { counts: matterCounts, records: matters },
  monitoring: { counts: monitoringCounts, records: monitorings },
  publications: { records: publications },
}

const labelOf = (
  labels: Readonly<Record<string, string>> | undefined,
  id: string,
) => labels?.[id] ?? id

export const ExtendedInEveryContext: Story = {
  render: function ExtendedInEveryContext(args) {
    const [context, setContext] = useState<LegalContext>(args.context)
    useEffect(() => setContext(args.context), [args.context])
    const { counts, records } = contextRecords[context]
    return (
      <div className="grid gap-4">
        <label className="flex items-center gap-2 text-sm">
          Contexto
          <select
            onChange={(event) => setContext(event.target.value as LegalContext)}
            value={context}
          >
            {legalContexts.map((id) => (
              <option key={id} value={id}>
                {id}
              </option>
            ))}
          </select>
        </label>
        <Legal
          {...({
            catalogs: args.catalogs,
            context,
            counts,
            definition: extendedViews[context],
            onAction: args.onAction,
            onStateChange: args.onStateChange,
            records,
            total: records.length,
          } as unknown as LegalProps)}
        />
      </div>
    )
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    for (const context of legalContexts) {
      await userEvent.selectOptions(
        canvas.getByRole('combobox', { name: 'Contexto' }),
        context,
      )
      const { column, sort } = extendedPerContext[context]
      const { labels } = legalViews[context]
      const removed = labelOf(labels.columns, column)
      await waitFor(() =>
        expect(headerTexts(canvasElement)).toContain(
          labelOf(labels.columns, 'title'),
        ),
      )
      await expect(headerTexts(canvasElement)).not.toContain(removed)

      const menu = await openDisplayMenu(canvasElement)
      await expect(sortTrigger(menu)).toHaveAccessibleName(
        `Ordenar ${labelOf(labels.sorts, sort)}`,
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

const renamedKinds = extendCollection(legalViews.matters, {
  change: {
    texts: { kinds: { lawsuit: 'Ação judicial', matter: 'Consultivo' } },
  },
})

export const ExtendedKindNames: Story = {
  args: { definition: renamedKinds } as never,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(
      (await canvas.findAllByText('Ação judicial')).length,
    ).toBeGreaterThan(0)
    await expect(canvas.queryByText('Processo', { exact: true })).toBeNull()
    await userEvent.click(
      canvas.getByRole('button', { name: 'Novo processo ou caso' }),
    )
    const menu = within(await screen.findByRole('menu'))
    await expect(
      menu.getByRole('menuitem', { name: /^Ação judicial/ }),
    ).toBeVisible()
    await expect(
      menu.getByRole('menuitem', { name: /^Consultivo/ }),
    ).toBeVisible()
    await closeMenus()
  },
  tags: ['!dev', '!autodocs'],
}

const withUnknownColumn = extendCollection(legalViews.matters, {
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
      visibleColumns: [...legalViews.matters.defaults.visibleColumns, 'extra'],
    },
    definition: withUnknownColumn,
  } as never,
  play: async ({ canvasElement }) => {
    await expect(await rowTitles(canvasElement)).toHaveLength(matters.length)
    await expect(headerTexts(canvasElement)).toContain('Extra')
    const extra = cellsUnder(canvasElement, 'Extra')
    await expect(extra).toHaveLength(matters.length)
    for (const cell of extra) await expect(cell).toHaveTextContent(/^$/)
    const numbers = cellsUnder(canvasElement, 'Número')
    await expect(numbers[0]).toHaveTextContent(String(matters[0].number))
  },
  tags: ['!dev', '!autodocs'],
}
