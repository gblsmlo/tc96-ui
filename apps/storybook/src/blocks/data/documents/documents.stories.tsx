import type { Meta, StoryObj } from '@storybook/react-vite'
import { Documents, type DocumentsProps } from '@tc96/ui/blocks/data/documents'
import { expect, fn, screen, userEvent, waitFor, within } from 'storybook/test'
import { metaComponent } from '../../../test-utils/meta-component.ts'
import {
  expectBulkActionsDisabled,
  expectRecordsStayWhileReloading,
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
    catalogs: { people },
    counts: countDocuments(records),
    onAction: fn(),
    onStateChange: fn(),
    pageCount: 1,
    pageSize: 25,
    pinnedRecords: records.filter((record) => record.pinned),
    records,
    savedViews,
    total: records.length,
  },
  component: metaComponent<DocumentsProps>(Documents),
  decorators: [
    (Story) => (
      <div className="h-[calc(100dvh-2rem)]">
        <Story />
      </div>
    ),
  ],
  parameters: { layout: 'padded' },
  render: (args) => <Documents {...args} />,
  title: 'Blocks/Data/Documents',
} satisfies Meta<DocumentsProps>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Gallery: Story = {
  args: { defaultState: { layout: 'gallery' } },
}

const selectionBarOf = async (canvasElement: HTMLElement) =>
  within(
    await within(canvasElement).findByRole('toolbar', {
      name: 'Ações dos documentos selecionados',
    }),
  )

export const TableSelection: Story = {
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
    await expect(args.onStateChange).toHaveBeenLastCalledWith(
      expect.objectContaining({ selectedIds: ['doc-201'] }),
      { selectedIds: ['doc-201'], type: 'select' },
    )
    await expect(canvas.getByText('1 selecionado')).toBeVisible()

    const bar = await selectionBarOf(canvasElement)
    await userEvent.click(bar.getByRole('button', { name: 'Baixar' }))
    await expect(args.onAction).toHaveBeenLastCalledWith({
      action: 'download',
      ids: ['doc-201'],
      type: 'run',
    })
  },
  tags: ['!dev', '!autodocs'],
}

export const RenamesTheSelectedRecord: Story = {
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement)
    const [first, second] = records.filter((record) => !record.pinned)
    if (!first || !second) throw new Error('The story needs two records.')
    await userEvent.click(
      canvas.getByRole('checkbox', { name: `Selecionar ${first.name}` }),
    )
    const bar = await selectionBarOf(canvasElement)
    await userEvent.click(bar.getByRole('button', { name: 'Renomear' }))
    await expect(args.onAction).toHaveBeenLastCalledWith({
      action: 'rename',
      ids: [first.id],
      type: 'run',
    })

    await userEvent.click(
      canvas.getByRole('checkbox', { name: `Selecionar ${first.name}` }),
    )
    await userEvent.click(
      canvas.getByRole('checkbox', { name: `Selecionar ${second.name}` }),
    )
    await expect(canvas.getByText('2 selecionados')).toBeVisible()
    await expect(
      (await selectionBarOf(canvasElement)).getByRole('button', {
        name: 'Renomear',
      }),
    ).toBeDisabled()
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
    const menu = await openDisplayMenu(canvasElement)
    await userEvent.click(menu.getByRole('menuitem', { name: /^Tipo/ }))
    await userEvent.click(
      await screen.findByRole('menuitemcheckbox', { name: 'Nota' }),
    )
    await expect(args.onStateChange).toHaveBeenLastCalledWith(
      expect.objectContaining({ filters: { type: ['note'] }, page: 1 }),
      { filter: 'type', type: 'filter', value: ['note'] },
    )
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
    await expect(args.onStateChange).toHaveBeenLastCalledWith(
      expect.objectContaining({ filters: {}, page: 1 }),
      { type: 'clearFilters' },
    )
    await closeMenu()
    await expect(
      within(canvasElement).getByRole('button', { name: 'Exibição' }),
    ).toBeVisible()
  },
  tags: ['!dev', '!autodocs'],
}

export const DisplayMenuFiltersByCreator: Story = {
  play: async ({ args, canvasElement }) => {
    const menu = await openDisplayMenu(canvasElement)
    await userEvent.click(menu.getByRole('menuitem', { name: /^Criado por/ }))
    await userEvent.click(
      await screen.findByRole('menuitemradio', { name: 'Beatriz Nogueira' }),
    )
    await expect(args.onStateChange).toHaveBeenLastCalledWith(
      expect.objectContaining({ filters: { creator: 'beatriz' }, page: 1 }),
      { filter: 'creator', type: 'filter', value: 'beatriz' },
    )
    await closeMenu()
    await expect(
      within(canvasElement).getByRole('button', { name: 'Exibição (1)' }),
    ).toBeVisible()
  },
  tags: ['!dev', '!autodocs'],
}

export const PinsFromRowActions: Story = {
  args: { defaultState: { layout: 'gallery' } },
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
    await expect(args.onAction).toHaveBeenLastCalledWith({
      action: 'pin',
      ids: [target.id],
      type: 'run',
    })
    await expect(args.onStateChange).not.toHaveBeenCalled()
  },
  tags: ['!dev', '!autodocs'],
}

export const RowMenuOffersWhatTheRecordAllows: Story = {
  play: async ({ canvasElement }) => {
    const locked = records.find(
      (record) => record.canEdit === false && record.canDelete === false,
    )
    if (!locked) throw new Error('The story needs a locked record.')
    await userEvent.click(
      within(canvasElement).getByRole('button', {
        name: `Ações de ${locked.name}`,
      }),
    )
    const menu = within(await screen.findByRole('menu'))
    await expect(
      menu.getAllByRole('menuitem').map((item) => item.textContent),
    ).toEqual(['Abrir', 'Baixar', 'Fixar', 'Visibilidade'])
    await expect(menu.queryByRole('separator')).toBeNull()
    await closeMenu()
  },
  tags: ['!dev', '!autodocs'],
}

export const DeleteIsDestructive: Story = {
  args: { defaultState: { selectedIds: [records[0].id] } },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const target = records.find((record) => record.canDelete !== false)
    if (!target) throw new Error('The story needs a deletable record.')
    await userEvent.click(
      canvas.getByRole('button', { name: `Ações de ${target.name}` }),
    )
    const remove = await screen.findByRole('menuitem', { name: 'Excluir' })
    await expect(remove).toHaveAttribute('data-variant', 'destructive')
    await expect(remove.previousElementSibling).toHaveAttribute(
      'role',
      'separator',
    )
    await closeMenu()
    await expect(
      within(
        canvas.getByRole('toolbar', {
          name: 'Ações dos documentos selecionados',
        }),
      ).getByRole('button', { name: 'Excluir' }),
    ).toHaveClass('text-destructive-foreground')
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
    await expect(args.onAction).toHaveBeenLastCalledWith({
      action: 'unpin',
      ids: [target.id],
      type: 'run',
    })
    await expect(args.onStateChange).not.toHaveBeenCalled()
  },
  tags: ['!dev', '!autodocs'],
}

export const CreateMenuReportsOption: Story = {
  play: async ({ args, canvasElement }) => {
    await userEvent.click(
      within(canvasElement).getByRole('button', { name: 'Novo' }),
    )
    await userEvent.click(await screen.findByRole('menuitem', { name: 'Nota' }))
    await expect(args.onAction).toHaveBeenLastCalledWith({
      option: 'note',
      type: 'create',
    })
    await expect(args.onStateChange).not.toHaveBeenCalled()
  },
  tags: ['!dev', '!autodocs'],
}

export const UploadReportsFiles: Story = {
  play: async ({ args, canvasElement }) => {
    const input = canvasElement.querySelector<HTMLInputElement>(
      '[data-slot="documents-upload-input"]',
    )
    if (!input) throw new Error('The upload input is missing.')
    const file = new File(['laudo'], 'Laudo.pdf', { type: 'application/pdf' })
    await userEvent.upload(input, file)
    await expect(args.onAction).toHaveBeenLastCalledWith({
      event: 'upload',
      payload: [file],
      type: 'event',
    })
  },
  tags: ['!dev', '!autodocs'],
}

export const DisplayMenuSorts: Story = {
  play: async ({ args, canvasElement }) => {
    const menu = await openDisplayMenu(canvasElement)
    await userEvent.click(menu.getByRole('menuitem', { name: /^Ordenação/ }))
    await userEvent.click(
      await screen.findByRole('menuitemradio', { name: 'Nome' }),
    )
    await expect(args.onStateChange).toHaveBeenLastCalledWith(
      expect.objectContaining({
        page: 1,
        sort: { direction: 'asc', id: 'name' },
      }),
      { sort: { direction: 'asc', id: 'name' }, type: 'sort' },
    )
    await closeMenu()
  },
  tags: ['!dev', '!autodocs'],
}

const [firstRecord] = records

export const Reloading: Story = {
  parameters: { a11y: reloadingA11y },
  args: { defaultState: { selectedIds: [firstRecord.id] }, pending: true },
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
  args: { defaultState: { layout: 'gallery' } },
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
  args: { defaultState: { layout: 'gallery' } },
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
  args: { pending: true, records: [], total: 0 },
  play: async ({ canvasElement }) => {
    const skeletonRows = await waitFor(() => {
      const outputs = canvasElement.querySelectorAll('output[aria-busy="true"]')
      if (outputs.length === 0) throw new Error('No skeleton row while pending')
      return outputs
    })
    for (const row of skeletonRows)
      await expect(row).toHaveTextContent('Carregando documentos')
    await expect(
      canvasElement.querySelector('[data-slot="collection-layout-reloading"]'),
    ).not.toHaveAttribute('aria-busy')
    await expect(
      within(canvasElement).queryByRole('region', { name: 'Fixados' }),
    ).toBeNull()
  },
  tags: ['!dev', '!autodocs'],
}
