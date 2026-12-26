import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  Revenue1 as Revenue1Block,
  type Revenue1Props,
} from '@tc96/blocks/data/revenue/revenue-1'
import {
  Revenue2 as Revenue2Block,
  type Revenue2Props,
} from '@tc96/blocks/data/revenue/revenue-2'
import { initialCollectionState } from '@tc96/patterns/collection/core'
import { expect, fn, screen, userEvent, waitFor, within } from 'storybook/test'
import { metaComponent } from '../../../test-utils/meta-component.ts'
import { accounts, regions, renewals, savedViews } from './fixtures/revenue.ts'
import { revenue1DefinitionPtBr } from './fixtures/revenue-1-definition-texts.ts'
import { revenue2DefinitionPtBr } from './fixtures/revenue-2-definition-texts.ts'
import { CollectionScreen } from '../shared/collection-screen.tsx'
import { storedStory } from '../shared/stored-story.ts'
import { regionsResource, renewalsResource } from './fixtures/revenue-api.ts'
import { savedPreferenceStory } from '../shared/saved-preference.tsx'

const pageSize = 20

const meta = {
  args: {
    locale: 'pt-BR',
    onAction: fn(),
    onStateChange: fn(),
    pageCount: Math.ceil(renewals.length / pageSize),
    records: renewals.slice(0, pageSize),
    savedViews,
    total: renewals.length,
  },
  component: metaComponent<Revenue1Props>(Revenue1Block),
  parameters: {
    docs: {
      usage: `
import { Revenue2 } from '@tc96/blocks/data/revenue/revenue-2'

export function RegionsScreen({ accounts, regions, state, onStateChange, onAction }) {
  return (
    <Revenue2
      onAction={onAction}
      onStateChange={onStateChange}
      records={accounts}
      regions={regions}
      state={state}
    />
  )
}
`,
    },
    layout: 'padded',
  },
  subcomponents: { Revenue2: metaComponent<Revenue2Props>(Revenue2Block) },
  title: 'Blocks/Data/Revenue',
} satisfies Meta<Revenue1Props>

export default meta

type Story = StoryObj<typeof meta>

export const Revenue1: Story = {
  ...storedStory(renewalsResource),
  name: 'Revenue1',
  render: (args) => (
    <CollectionScreen
      locale="pt-BR"
      {...args}
      block={Revenue1Block}
      resource={renewalsResource}
    />
  ),
}

type RegionsStory = StoryObj<Revenue2Props>

const byRegion = {
  args: {
    pageCount: undefined,
    records: accounts,
    regions,
    savedViews: undefined,
    search: '',
    total: undefined,
  },
  render: (args) => (
    <Revenue2Block
      definition={revenue2DefinitionPtBr}
      locale="pt-BR"
      {...args}
    />
  ),
} satisfies RegionsStory

export const Revenue2: RegionsStory = {
  ...storedStory(regionsResource),
  args: byRegion.args,
  name: 'Revenue2',
  render: (args) => (
    <CollectionScreen
      locale="pt-BR"
      {...args}
      block={Revenue2Block}
      resource={regionsResource}
    />
  ),
}

const [atlas] = renewals

const openMenuItem = async (trigger: string, item: RegExp) => {
  await userEvent.click(screen.getByRole('button', { name: trigger }))
  await userEvent.click(await screen.findByRole('menuitem', { name: item }))
}

const closeMenus = async () => {
  await userEvent.keyboard('{Escape}')
  await userEvent.keyboard('{Escape}')
  await waitFor(() => expect(screen.queryByRole('menu')).toBeNull())
}

export const RenewalsSortReportsOnce: Story = {
  args: { definition: revenue1DefinitionPtBr },
  play: async ({ args }) => {
    await expect(
      screen.queryByRole('button', { name: /^Renovação/ }),
    ).toBeNull()
    await openMenuItem('Configurações', /^Ordenação/)
    await userEvent.click(
      await screen.findByRole('menuitemradio', { name: 'Renovação' }),
    )
    await expect(args.onStateChange).toHaveBeenCalledOnce()
    await expect(args.onStateChange).toHaveBeenCalledWith(
      expect.objectContaining({ sort: { direction: 'asc', id: 'renewal' } }),
      { sort: { direction: 'asc', id: 'renewal' }, type: 'sort' },
    )
    await expect(args.onAction).not.toHaveBeenCalled()
    await closeMenus()
  },
  tags: ['!dev', '!autodocs'],
}

export const RenewalsDensityReportsOnce: Story = {
  args: { definition: revenue1DefinitionPtBr },
  play: async ({ args }) => {
    await openMenuItem('Configurações', /^Altura das linhas/)
    await userEvent.click(
      await screen.findByRole('menuitemradio', { name: 'Compacta' }),
    )
    await expect(args.onStateChange).toHaveBeenCalledOnce()
    await expect(args.onStateChange).toHaveBeenCalledWith(
      expect.objectContaining({ density: 'compact' }),
      { density: 'compact', type: 'density' },
    )
    await closeMenus()
  },
  tags: ['!dev', '!autodocs'],
}

export const RenewalsSelectionAssignsAnOwner: Story = {
  args: { definition: revenue1DefinitionPtBr },
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(
      canvas.queryByRole('button', { name: `Abrir ${atlas.account.name}` }),
    ).toBeNull()
    await userEvent.click(
      canvas.getByRole('checkbox', {
        name: `Selecionar ${atlas.account.name}`,
      }),
    )
    await expect(
      await canvas.findByText('1 renovação selecionada'),
    ).toBeVisible()
    await userEvent.click(
      canvas.getByRole('button', { name: /Atribuir responsável/ }),
    )
    await userEvent.click(
      await screen.findByRole('menuitem', { name: atlas.owner.label }),
    )
    await expect(args.onAction).toHaveBeenCalledWith({
      action: 'assignOwner',
      choice: atlas.owner.id,
      ids: [atlas.id],
      type: 'run',
    })
  },
  tags: ['!dev', '!autodocs'],
}

export const RenewalsSelectionMovesTheStage: Story = {
  args: { definition: revenue1DefinitionPtBr },
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement)
    await userEvent.click(
      canvas.getByRole('checkbox', {
        name: `Selecionar ${atlas.account.name}`,
      }),
    )
    await userEvent.click(
      await canvas.findByRole('button', { name: /Mover etapa/ }),
    )
    await userEvent.click(
      await screen.findByRole('menuitem', { name: 'Assinada' }),
    )
    await expect(args.onAction).toHaveBeenCalledWith({
      action: 'moveStage',
      choice: 'signed',
      ids: [atlas.id],
      type: 'run',
    })
  },
  tags: ['!dev', '!autodocs'],
}

export const RenewalsConditionsReportTheEvent: Story = {
  args: { definition: revenue1DefinitionPtBr, conditions: [] },
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement)
    await userEvent.click(canvas.getByRole('button', { name: 'Filtros' }))
    await userEvent.click(await screen.findByRole('option', { name: 'Risco' }))
    await expect(args.onAction).toHaveBeenCalledOnce()
    await expect(args.onAction).toHaveBeenCalledWith({
      event: 'conditions',
      payload: [expect.objectContaining({ columnId: 'risk', operator: 'is' })],
      type: 'event',
    })
    await expect(args.onStateChange).not.toHaveBeenCalled()
  },
  tags: ['!dev', '!autodocs'],
}

export const RenewalsNoChipsWithoutConditions: Story = {
  args: { definition: revenue1DefinitionPtBr },
  play: async ({ canvasElement }) => {
    await expect(
      within(canvasElement).queryByRole('button', { name: 'Filtros' }),
    ).toBeNull()
  },
  tags: ['!dev', '!autodocs'],
}

export const RenewalsCreateReports: Story = {
  args: { definition: revenue1DefinitionPtBr },
  play: async ({ args, canvasElement }) => {
    await userEvent.click(
      within(canvasElement).getByRole('button', { name: 'Nova transação' }),
    )
    await expect(args.onAction).toHaveBeenCalledOnce()
    await expect(args.onAction).toHaveBeenCalledWith({ type: 'create' })
    await expect(args.onStateChange).not.toHaveBeenCalled()
  },
  tags: ['!dev', '!autodocs'],
}

export const RenewalsSaveViewReportsTheState: Story = {
  args: { definition: revenue1DefinitionPtBr },
  play: async ({ args }) => {
    await openMenuItem('Configurações', /^Altura das linhas/)
    await userEvent.click(
      await screen.findByRole('menuitemradio', { name: 'Compacta' }),
    )
    await closeMenus()
    await userEvent.click(screen.getByRole('button', { name: 'Configurações' }))
    await userEvent.click(
      await screen.findByRole('menuitem', { name: /Salvar view/ }),
    )
    await expect(args.onAction).toHaveBeenCalledOnce()
    await expect(args.onAction).toHaveBeenCalledWith({
      state: expect.objectContaining({ density: 'compact' }),
      type: 'savePreference',
    })
    await closeMenus()
  },
  tags: ['!dev', '!autodocs'],
}

export const RenewalsPageReportsOnce: Story = {
  args: {
    defaultState: { pageSize: 10 },
    definition: revenue1DefinitionPtBr,
    pageCount: 2,
    records: renewals.slice(0, 10),
  },
  play: async ({ args, canvasElement }) => {
    await userEvent.click(
      within(canvasElement).getByRole('button', { name: /Próxima página/ }),
    )
    await expect(args.onStateChange).toHaveBeenCalledOnce()
    await expect(args.onStateChange).toHaveBeenCalledWith(
      expect.objectContaining({ page: 2 }),
      { page: 2, type: 'page' },
    )
  },
  tags: ['!dev', '!autodocs'],
}

const northAmerica = accounts.filter((account) => account.regionId === 'na')

export const RegionsGroupRowShowsSubtotals: RegionsStory = {
  ...byRegion,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const arr = canvasElement.querySelectorAll('[data-subtotal="arr"]')
    await expect(arr).toHaveLength(regions.length)
    await expect(arr[0]).toHaveTextContent(
      new Intl.NumberFormat('pt-BR', {
        currency: 'BRL',
        maximumFractionDigits: 0,
        style: 'currency',
      })
        .format(northAmerica.reduce((total, item) => total + item.arr, 0))
        .replace(/\s/g, ' '),
    )
    await expect(
      canvasElement.querySelector('[data-subtotal="renewal"]'),
    ).toHaveTextContent('Próxima 30 de jun. de 2026')
    await expect(
      canvas.getByText('Contas estratégicas dos EUA e do Canadá'),
    ).toBeVisible()
    await expect(
      canvasElement.querySelectorAll('[data-subtotal="nrr"]'),
    ).toHaveLength(regions.length)
  },
  tags: ['!dev', '!autodocs'],
}

export const RegionsCollapseReportsOnce: RegionsStory = {
  ...byRegion,
  play: async ({ args, canvasElement }) => {
    await userEvent.click(
      within(canvasElement).getByRole('button', {
        name: 'Recolher América do Norte',
      }),
    )
    await expect(args.onStateChange).toHaveBeenCalledOnce()
    await expect(args.onStateChange).toHaveBeenCalledWith(
      expect.objectContaining({ collapsedGroupIds: ['na'] }),
      { collapsed: true, groupId: 'na', type: 'collapseGroup' },
    )
    await expect(args.onAction).not.toHaveBeenCalled()
  },
  tags: ['!dev', '!autodocs'],
}

export const RegionsCollapseAllReportsTheEvent: RegionsStory = {
  ...byRegion,
  args: {
    ...byRegion.args,
    state: initialCollectionState(revenue2DefinitionPtBr),
  },
  play: async ({ args, canvasElement }) => {
    await userEvent.click(
      within(canvasElement).getByRole('button', { name: 'Recolher tudo' }),
    )
    await expect(args.onAction).toHaveBeenCalledOnce()
    await expect(args.onAction).toHaveBeenCalledWith({
      event: 'collapseGroups',
      payload: regions.map((region) => region.id),
      type: 'event',
    })
    await expect(args.onStateChange).not.toHaveBeenCalled()
  },
  tags: ['!dev', '!autodocs'],
}

export const RegionsNoCollapseAllWithoutState: RegionsStory = {
  ...byRegion,
  play: async ({ canvasElement }) => {
    await expect(
      within(canvasElement).queryByRole('button', { name: 'Recolher tudo' }),
    ).toBeNull()
  },
  tags: ['!dev', '!autodocs'],
}

export const RegionsSearchAndExportReport: RegionsStory = {
  ...byRegion,
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement)
    await userEvent.type(
      canvas.getByRole('searchbox', { name: 'Buscar contas' }),
      'a{Enter}',
    )
    await expect(args.onAction).toHaveBeenLastCalledWith({
      event: 'search',
      payload: 'a',
      type: 'event',
    })
    await userEvent.click(canvas.getByRole('button', { name: 'Exportar' }))
    await expect(args.onAction).toHaveBeenLastCalledWith({
      event: 'export',
      payload: null,
      type: 'event',
    })
  },
  tags: ['!dev', '!autodocs'],
}

export const RegionsHealthFilterReportsOnce: RegionsStory = {
  ...byRegion,
  play: async ({ args }) => {
    await openMenuItem('Exibição', /^Saúde/)
    await userEvent.click(
      await screen.findByRole('menuitemradio', { name: 'Em risco' }),
    )
    await expect(args.onStateChange).toHaveBeenCalledOnce()
    await expect(args.onStateChange).toHaveBeenCalledWith(
      expect.objectContaining({ filters: { health: 'atRisk' } }),
      { filter: 'health', type: 'filter', value: 'atRisk' },
    )
    await closeMenus()
  },
  tags: ['!dev', '!autodocs'],
}

export const RegionsWithoutOnActionHaveNoButtons: RegionsStory = {
  ...byRegion,
  args: { ...byRegion.args, onAction: undefined, search: undefined },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.queryByRole('button', { name: 'Exportar' })).toBeNull()
    await expect(canvas.queryByRole('searchbox')).toBeNull()
  },
  tags: ['!dev', '!autodocs'],
}

export const Revenue2SavesThePreference: RegionsStory = savedPreferenceStory(
  regionsResource,
  { density: 'compact' },
  Revenue2,
)
