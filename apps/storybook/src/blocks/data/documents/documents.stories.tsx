import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  Documents,
  documentsViewSettingsSchema,
} from '@tc96/ui/blocks/data/documents'
import { expect, fn, screen, userEvent, waitFor, within } from 'storybook/test'
import {
  expectBulkActionsDisabled,
  expectRecordsStayWhileReloading,
  expectSkeletonWhilePending,
  reloadingA11y,
} from '../../../test-utils/reloading.ts'
import {
  countDocuments,
  people,
  records,
  savedViews,
} from './fixtures/documents.ts'

const meta = {
  args: {
    counts: countDocuments(records),
    mode: 'table',
    onBulkDelete: fn(),
    onBulkDownload: fn(),
    onBulkPinnedChange: fn(),
    onCollapsedGroupIdsChange: fn(),
    onCreateLink: fn(),
    onCreateNote: fn(),
    onCreatePage: fn(),
    onCreatorFilterChange: fn(),
    onDelete: fn(),
    onDownload: fn(),
    onGroupByChange: fn(),
    onModeChange: fn(),
    onOpen: fn(),
    onPageChange: fn(),
    onPinnedChange: fn(),
    onRename: fn(),
    onSavedViewSelect: fn(),
    onSelectedIdsChange: fn(),
    onShare: fn(),
    onSortChange: fn(),
    onTypeFilterChange: fn(),
    onUpload: fn(),
    onViewChange: fn(),
    page: 1,
    pageCount: 1,
    pageSize: 25,
    people,
    pinnedRecords: records.filter((record) => record.pinned),
    records,
    savedViews,
    total: records.length,
  },
  component: Documents,
  decorators: [
    (Story) => (
      <div className="h-[calc(100dvh-2rem)]">
        <Story />
      </div>
    ),
  ],
  parameters: { layout: 'padded' },
  title: 'Blocks/Data/Documents',
} satisfies Meta<typeof Documents>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Gallery: Story = {
  args: {
    mode: 'gallery',
    viewSettingsSchema: {
      ...documentsViewSettingsSchema,
      modes: [{ icon: 'gallery', label: 'Galeria', value: 'gallery' }],
    } as unknown as typeof documentsViewSettingsSchema,
  },
}

export const TableSelection: Story = {
  args: { mode: 'table' },
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement)
    const pinned = canvas.getByRole('region', { name: 'Fixados' })
    await expect(
      within(pinned).getByRole('button', {
        name: 'Desafixar Pauta da reunião com a Moinho Santa Clara',
      }),
    ).toBeVisible()

    await userEvent.click(
      canvas.getByRole('checkbox', {
        name: 'Selecionar Contrato de fornecimento assinado.pdf',
      }),
    )
    await expect(args.onSelectedIdsChange).toHaveBeenLastCalledWith(['doc-201'])
    await expect(canvas.getByText('1 selecionado')).toBeVisible()

    await userEvent.click(canvas.getByRole('button', { name: 'Baixar' }))
    await expect(args.onBulkDownload).toHaveBeenCalledWith(['doc-201'])
  },
  tags: ['!dev', '!autodocs'],
}

export const RenamesTheSelectedRecord: Story = {
  args: { mode: 'table' },
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement)
    const [first, second] = records.filter((record) => !record.pinned)
    if (!first || !second) throw new Error('The story needs two records.')
    await userEvent.click(
      canvas.getByRole('checkbox', { name: `Selecionar ${first.name}` }),
    )
    await userEvent.click(canvas.getByRole('button', { name: 'Renomear' }))
    await expect(args.onRename).toHaveBeenLastCalledWith(first.id)

    await userEvent.click(
      canvas.getByRole('checkbox', { name: `Selecionar ${first.name}` }),
    )
    await userEvent.click(
      canvas.getByRole('checkbox', { name: `Selecionar ${second.name}` }),
    )
    await expect(canvas.getByText('2 selecionados')).toBeVisible()
    await expect(
      canvas.queryByRole('button', { name: 'Renomear' }),
    ).not.toBeInTheDocument()
  },
  tags: ['!dev', '!autodocs'],
}

const openDisplayMenu = async (
  canvasElement: HTMLElement,
  name = 'Exibição',
) => {
  await userEvent.click(within(canvasElement).getByRole('button', { name }))
  return within(await screen.findByRole('menu'))
}

const closeMenu = async () => {
  while (screen.queryAllByRole('menu').length > 0) {
    const open = screen.queryAllByRole('menu').length
    await userEvent.keyboard('{Escape}')
    await waitFor(() =>
      expect(screen.queryAllByRole('menu').length).toBeLessThan(open),
    )
  }
}

export const DisplayMenuFiltersByType: Story = {
  play: async ({ args, canvasElement }) => {
    const typeSpy = args.onTypeFilterChange
    if (!typeSpy) throw new Error('The story needs onTypeFilterChange.')
    const menu = await openDisplayMenu(canvasElement)
    await userEvent.click(menu.getByRole('menuitem', { name: /^Tipo/ }))
    await userEvent.click(
      await screen.findByRole('menuitemcheckbox', { name: 'Nota' }),
    )
    await expect(typeSpy).toHaveBeenLastCalledWith(['note'])
    await closeMenu()
    await expect(
      within(canvasElement).getByRole('button', { name: 'Exibição (1)' }),
    ).toBeVisible()

    await userEvent.click(
      within(canvasElement).getByRole('button', { name: 'Exibição (1)' }),
    )
    await userEvent.click(
      await screen.findByRole('menuitem', { name: 'Limpar filtros' }),
    )
    await expect(typeSpy).toHaveBeenLastCalledWith([])
    await closeMenu()
    await expect(
      within(canvasElement).getByRole('button', { name: 'Exibição' }),
    ).toBeVisible()
  },
  tags: ['!dev', '!autodocs'],
}

export const DisplayMenuFiltersByCreator: Story = {
  play: async ({ args, canvasElement }) => {
    const creatorSpy = args.onCreatorFilterChange
    if (!creatorSpy) throw new Error('The story needs onCreatorFilterChange.')
    const menu = await openDisplayMenu(canvasElement)
    await userEvent.click(menu.getByRole('menuitem', { name: /^Criado por/ }))
    await userEvent.click(
      await screen.findByRole('menuitemradio', { name: 'Beatriz Nogueira' }),
    )
    await expect(creatorSpy).toHaveBeenLastCalledWith('beatriz')
    await closeMenu()
    await expect(
      within(canvasElement).getByRole('button', { name: 'Exibição (1)' }),
    ).toBeVisible()
  },
  tags: ['!dev', '!autodocs'],
}

export const PinsFromRowActions: Story = {
  args: { mode: 'gallery' },
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement)
    const target = records.find((record) => !record.pinned)
    if (!target) throw new Error('The story needs an unpinned record.')
    await userEvent.click(
      canvas.getByRole('button', { name: `Ações de ${target.name}` }),
    )
    await userEvent.click(
      await screen.findByRole('menuitem', { name: 'Fixar' }),
    )
    await expect(args.onPinnedChange).toHaveBeenLastCalledWith(target.id, true)
  },
  tags: ['!dev', '!autodocs'],
}

export const UnpinsFromPinnedStrip: Story = {
  play: async ({ args, canvasElement }) => {
    const pinned = within(canvasElement).getByRole('region', {
      name: 'Fixados',
    })
    const target = records.find((record) => record.pinned)
    if (!target) throw new Error('The story needs a pinned record.')
    await userEvent.click(
      within(pinned).getByRole('button', { name: `Desafixar ${target.name}` }),
    )
    await expect(args.onPinnedChange).toHaveBeenLastCalledWith(target.id, false)
  },
  tags: ['!dev', '!autodocs'],
}

export const DisplayMenuSorts: Story = {
  play: async ({ args, canvasElement }) => {
    const sortSpy = args.onSortChange
    if (!sortSpy) throw new Error('The story needs onSortChange.')
    const menu = await openDisplayMenu(canvasElement)
    await userEvent.click(menu.getByRole('menuitem', { name: /^Ordenação/ }))
    await userEvent.click(
      await screen.findByRole('menuitemradio', { name: 'Nome' }),
    )
    await expect(sortSpy).toHaveBeenLastCalledWith('name')
    await closeMenu()
  },
  tags: ['!dev', '!autodocs'],
}

const [firstRecord] = records

export const Reloading: Story = {
  parameters: { a11y: reloadingA11y },
  args: { pending: true, selectedIds: [firstRecord.id] },
  play: async ({ canvasElement }) => {
    await expectRecordsStayWhileReloading(
      canvasElement,
      firstRecord.name,
      'Carregando documentos',
    )
    await expectBulkActionsDisabled(
      canvasElement,
      'Ações dos documentos selecionados',
      'Limpar seleção',
    )
  },
  tags: ['!dev', '!autodocs'],
}

export const LinkPreview: Story = {
  args: { mode: 'gallery' },
  play: async ({ canvasElement }) => {
    const card = within(canvasElement).getByRole('article', {
      name: 'Índice IGP-M acumulado',
    })
    const image = card.querySelector('[data-slot="documents-preview"] img')
    await expect(image).not.toBeNull()
    await expect(image?.getAttribute('src')).toMatch(/^data:image\/svg\+xml/)
  },
  tags: ['!dev', '!autodocs'],
}

export const SharedMark: Story = {
  args: { mode: 'gallery' },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const shared = canvas.getByRole('article', {
      name: 'Índice IGP-M acumulado',
    })
    await expect(
      shared.querySelector('[data-slot="documents-shared-mark"]'),
    ).toHaveAttribute('role', 'img')
    const privateCard = canvas.getByRole('article', {
      name: 'Procuração ad judicia.docx',
    })
    await expect(
      privateCard.querySelector('[data-slot="documents-shared-mark"]'),
    ).toBeNull()
    const pinned = canvas.getByRole('region', { name: 'Fixados' })
    await expect(
      pinned.querySelector('[data-slot="documents-shared-mark"]'),
    ).not.toBeNull()
  },
  tags: ['!dev', '!autodocs'],
}

export const PendingShowsSkeleton: Story = {
  args: { pending: true, pinnedRecords: [], records: [], total: 0 },
  play: async ({ canvasElement }) => {
    await expectSkeletonWhilePending(canvasElement)
  },
  tags: ['!dev', '!autodocs'],
}
