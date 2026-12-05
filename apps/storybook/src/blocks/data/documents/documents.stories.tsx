import type { Meta, StoryObj } from '@storybook/react-vite'
import { Documents } from '@tc96/ui/blocks/data/documents'
import { expect, fn, screen, userEvent, waitFor, within } from 'storybook/test'
import {
  countDocuments,
  people,
  records,
  savedViews,
  typeColors,
  uploads,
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
    typeColors,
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

export const Default: Story = {
  name: 'Documents',
}

export const List: Story = {
  args: { mode: 'list' },
}

export const Gallery: Story = {
  args: { mode: 'gallery' },
}

export const Uploading: Story = {
  args: {
    pinnedRecords: [],
    records: [...uploads, ...records],
    total: uploads.length + records.length,
  },
}

export const ListSelection: Story = {
  args: { mode: 'list' },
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
