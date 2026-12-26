import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  type LegalMatter,
  Legal1 as Legal1Block,
  type Legal1Props,
} from '@tc96/blocks/data/legal/legal-1'
import {
  Legal2 as Legal2Block,
  type Legal2Props,
} from '@tc96/blocks/data/legal/legal-2'
import {
  Legal3 as Legal3Block,
  type Legal3Props,
} from '@tc96/blocks/data/legal/legal-3'
import {
  Legal4 as Legal4Block,
  type Legal4Props,
} from '@tc96/blocks/data/legal/legal-4'
import {
  Legal5 as Legal5Block,
  type Legal5Props,
} from '@tc96/blocks/data/legal/legal-5'
import {
  Legal6 as Legal6Block,
  type Legal6Props,
} from '@tc96/blocks/data/legal/legal-6'
import {
  Legal7 as Legal7Block,
  type Legal7Props,
} from '@tc96/blocks/data/legal/legal-7'
import {
  type CollectionDefinition,
  type CollectionState,
  extendCollection,
  initialCollectionState,
} from '@tc96/patterns/collection/core'
import { type ComponentType, useState } from 'react'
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
import { legal1DefinitionPtBr } from './fixtures/legal-1-definition-texts.ts'
import { legal2DefinitionPtBr } from './fixtures/legal-2-definition-texts.ts'
import { legal3DefinitionPtBr } from './fixtures/legal-3-definition-texts.ts'
import { legal4DefinitionPtBr } from './fixtures/legal-4-definition-texts.ts'
import { legal5DefinitionPtBr } from './fixtures/legal-5-definition-texts.ts'
import { legal6DefinitionPtBr } from './fixtures/legal-6-definition-texts.ts'
import { legal7DefinitionPtBr } from './fixtures/legal-7-definition-texts.ts'
import { CollectionScreen } from '../shared/collection-screen.tsx'
import { storedStory } from '../shared/stored-story.ts'
import {
  mattersResource,
  deadlinesResource,
  publicationsResource,
  monitoringsResource,
  contractsResource,
  feesResource,
  firmClientsResource,
} from './fixtures/legal-api.ts'

const meta = {
  args: {
    catalogs: { clients, people: owners, phases, tags },
    counts: matterCounts,
    locale: 'pt-BR',
    onAction: fn(),
    onStateChange: fn(),
    pageCount: 1,
    records: matters,
    total: matters.length,
  },
  component: metaComponent<Legal1Props>(Legal1Block),
  parameters: { layout: 'padded' },
  subcomponents: {
    Legal2: metaComponent<Legal2Props>(Legal2Block),
    Legal3: metaComponent<Legal3Props>(Legal3Block),
    Legal4: metaComponent<Legal4Props>(Legal4Block),
    Legal5: metaComponent<Legal5Props>(Legal5Block),
    Legal6: metaComponent<Legal6Props>(Legal6Block),
    Legal7: metaComponent<Legal7Props>(Legal7Block),
  },
  title: 'Blocks/Data/Legal',
} satisfies Meta<Legal1Props>

export default meta

type Story = StoryObj<typeof meta>

export const Legal1: Story = {
  ...storedStory(mattersResource),
  name: 'Legal1',
  render: (args) => (
    <CollectionScreen
      {...args}
      block={Legal1Block}
      resource={mattersResource}
    />
  ),
}

export const Legal2: StoryObj<Legal2Props> = {
  ...storedStory(deadlinesResource),
  args: {
    counts: deadlineCounts,
    records: deadlines,
    total: deadlines.length,
  },
  name: 'Legal2',
  render: (args) => (
    <CollectionScreen
      {...args}
      block={Legal2Block}
      resource={deadlinesResource}
    />
  ),
}

export const Legal3: StoryObj<Legal3Props> = {
  ...storedStory(publicationsResource),
  args: {
    counts: undefined,
    records: publications,
    total: publications.length,
  },
  name: 'Legal3',
  render: (args) => (
    <CollectionScreen
      {...args}
      block={Legal3Block}
      resource={publicationsResource}
    />
  ),
}

export const Legal4: StoryObj<Legal4Props> = {
  ...storedStory(monitoringsResource),
  args: {
    counts: monitoringCounts,
    records: monitorings,
    total: monitorings.length,
  },
  name: 'Legal4',
  render: (args) => (
    <CollectionScreen
      {...args}
      block={Legal4Block}
      resource={monitoringsResource}
    />
  ),
}

export const Legal5: StoryObj<Legal5Props> = {
  ...storedStory(contractsResource),
  args: {
    counts: undefined,
    records: contracts,
    total: contracts.length,
  },
  name: 'Legal5',
  render: (args) => (
    <CollectionScreen
      {...args}
      block={Legal5Block}
      resource={contractsResource}
    />
  ),
}

export const Legal6: StoryObj<Legal6Props> = {
  ...storedStory(feesResource),
  args: {
    counts: undefined,
    records: fees,
    total: fees.length,
  },
  name: 'Legal6',
  render: (args) => (
    <CollectionScreen {...args} block={Legal6Block} resource={feesResource} />
  ),
}

export const Legal7: StoryObj<Legal7Props> = {
  ...storedStory(firmClientsResource),
  args: {
    counts: undefined,
    records: firmClients,
    total: firmClients.length,
  },
  name: 'Legal7',
  render: (args) => (
    <CollectionScreen
      {...args}
      block={Legal7Block}
      resource={firmClientsResource}
    />
  ),
}

const [firstMatter] = matters

export const Reloading: Story = {
  parameters: { a11y: reloadingA11y },
  args: {
    definition: legal1DefinitionPtBr,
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
  args: { definition: legal1DefinitionPtBr },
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
  args: { definition: legal1DefinitionPtBr },
  ...mountsOnce(pendingArgs, {
    footer: true,
    mode: 'table',
    recordText: firstMatter.title,
  }),
  tags: ['!dev', '!autodocs'],
}

export const MountsOnceInTheKanban: Story = {
  args: {
    definition: legal1DefinitionPtBr,
    defaultState: { layout: 'kanban' },
  },
  ...mountsOnce(pendingArgs, {
    footer: false,
    mode: 'kanban',
    recordText: firstMatter.title,
  }),
  tags: ['!dev', '!autodocs'],
}

const extendedMatters = extendCollection(legal1DefinitionPtBr, {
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
      options: { area: legal1DefinitionPtBr.texts.areas },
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
  render: (args) => {
    const [sort, setSort] = useState(
      () => initialCollectionState(extendedMatters).sort,
    )
    return (
      <Legal1Block
        locale="pt-BR"
        catalogs={{ clients, people: legalOwners, phases, tags }}
        counts={args.counts}
        definition={extendedMatters}
        onAction={args.onAction}
        onStateChange={(state) => setSort(state.sort)}
        pageCount={args.pageCount}
        records={sortMatters(args.records as LegalMatter[], sort)}
        total={args.total}
      />
    )
  },
  play: async ({ canvasElement }) => {
    await expectExtendedSort(canvasElement)
    await closeMenus()
  },
  tags: ['!dev', '!autodocs'],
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

const legalBlocks = {
  'legal-1': {
    block: Legal1Block,
    column: 'number',
    counts: matterCounts,
    definition: legal1DefinitionPtBr,
    records: matters,
    sort: 'title',
  },
  'legal-2': {
    block: Legal2Block,
    column: 'lawsuit',
    counts: deadlineCounts,
    definition: legal2DefinitionPtBr,
    records: deadlines,
    sort: 'fatalDate',
  },
  'legal-3': {
    block: Legal3Block,
    column: 'number',
    counts: undefined,
    definition: legal3DefinitionPtBr,
    records: publications,
    sort: 'availableOn',
  },
  'legal-4': {
    block: Legal4Block,
    column: 'number',
    counts: monitoringCounts,
    definition: legal4DefinitionPtBr,
    records: monitorings,
    sort: 'lastChecked',
  },
  'legal-5': {
    block: Legal5Block,
    column: 'code',
    counts: undefined,
    definition: legal5DefinitionPtBr,
    records: contracts,
    sort: 'endsOn',
  },
  'legal-6': {
    block: Legal6Block,
    column: 'clients',
    counts: undefined,
    definition: legal6DefinitionPtBr,
    records: fees,
    sort: 'amount',
  },
  'legal-7': {
    block: Legal7Block,
    column: 'owner',
    counts: undefined,
    definition: legal7DefinitionPtBr,
    records: firmClients,
    sort: 'since',
  },
}

type LegalBlockName = keyof typeof legalBlocks

const legalBlockNames = Object.keys(legalBlocks) as LegalBlockName[]

const extendDefinition = extendCollection as unknown as (
  definition: CollectionDefinition,
  extension: object,
) => CollectionDefinition

const extendedBlocks = Object.fromEntries(
  legalBlockNames.map((name) => {
    const { column, definition, sort } = legalBlocks[name]
    return [
      name,
      extendDefinition(definition, {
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
) as unknown as Record<LegalBlockName, CollectionDefinition>

const labelOf = (
  labels: Readonly<Record<string, string>> | undefined,
  id: string,
) => labels?.[id] ?? id

export const ExtendedInEveryBlock: Story = {
  render: function ExtendedInEveryBlock(args) {
    const [name, setName] = useState<LegalBlockName>('legal-1')
    const { block, counts, records } = legalBlocks[name]
    const Block = block as ComponentType<Record<string, unknown>>
    return (
      <div className="grid gap-4">
        <label className="flex items-center gap-2 text-sm">
          Block
          <select
            onChange={(event) => setName(event.target.value as LegalBlockName)}
            value={name}
          >
            {legalBlockNames.map((id) => (
              <option key={id} value={id}>
                {id}
              </option>
            ))}
          </select>
        </label>
        <Block
          catalogs={args.catalogs}
          counts={counts}
          definition={extendedBlocks[name]}
          locale={args.locale}
          onAction={args.onAction}
          onStateChange={args.onStateChange}
          records={records}
          total={records.length}
        />
      </div>
    )
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    for (const name of legalBlockNames) {
      await userEvent.selectOptions(
        canvas.getByRole('combobox', { name: 'Block' }),
        name,
      )
      const { column, definition, sort } = legalBlocks[name]
      const { labels } = definition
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

const renamedKinds = extendCollection(legal1DefinitionPtBr, {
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

const withUnknownColumn = extendCollection(legal1DefinitionPtBr, {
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
        ...legal1DefinitionPtBr.defaults.visibleColumns,
        'extra',
      ],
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
