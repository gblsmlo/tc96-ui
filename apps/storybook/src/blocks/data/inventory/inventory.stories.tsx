import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  Inventory1,
  type InventoryCellErrors,
  type InventoryDraft,
  type Inventory1Props,
  inventoryRowOf,
} from '@tc96/blocks/data/inventory/inventory-1'
import { useMemo, useState } from 'react'
import { expect, fn, screen, userEvent, waitFor, within } from 'storybook/test'
import { metaComponent } from '../../../test-utils/meta-component.ts'
import { products, rows } from './fixtures/inventory.ts'
import { inventory1DefinitionPtBr } from './fixtures/inventory-1-definition-texts.ts'
import { Reloadable } from '../shared/reloadable.tsx'
import { freshStory, storedStory } from '../shared/stored-story.ts'
import { inventoryResource } from './fixtures/inventory-api.ts'
import { InventoryScreen } from './fixtures/inventory-screen.tsx'
import { savedPreferenceStory } from '../shared/saved-preference.tsx'

const pageSize = 20

const meta = {
  args: {
    onAction: fn(),
    onStateChange: fn(),
    pageCount: Math.ceil(rows.length / pageSize),
    records: rows,
    search: '',
    total: rows.length,
    unsavedCount: 0,
  },
  component: metaComponent<Inventory1Props>(Inventory1),
  parameters: {
    docs: {
      usage: `
import { Inventory1, inventoryRowOf } from '@tc96/blocks/data/inventory/inventory-1'

export function InventoryScreen({ products, drafts, errors, state, onStateChange, onAction }) {
  return (
    <Inventory1
      onAction={onAction}
      onStateChange={onStateChange}
      records={products.map((product) =>
        inventoryRowOf(product, drafts[product.id], errors[product.id]),
      )}
      state={state}
      unsavedCount={Object.values(drafts).flatMap(Object.keys).length}
    />
  )
}
`,
    },
    layout: 'padded',
  },
  render: (args) => (
    <Inventory1
      definition={inventory1DefinitionPtBr}
      locale="pt-BR"
      {...args}
    />
  ),
  title: 'Blocks/Data/Inventory',
} satisfies Meta<Inventory1Props>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  ...storedStory(inventoryResource),
  name: 'Inventory1',
  render: ({ onAction, onStateChange }) => (
    <InventoryScreen onAction={onAction} onStateChange={onStateChange} />
  ),
}

const [shirt, boots] = products

const rowOf = (name: string) => {
  const row = screen
    .getAllByRole('row')
    .find((candidate) => within(candidate).queryByText(name) !== null)
  if (!row) throw new Error(`No row for ${name}`)
  return row
}

const cellOf = (name: string, column: number) => {
  const cell = within(rowOf(name)).getAllByRole('cell')[column]
  if (!cell) throw new Error(`No cell ${column} for ${name}`)
  return cell
}

const priceColumn = 2
const stockColumn = 3

const editCell = async (
  name: string,
  column: number,
  label: string,
  text: string,
) => {
  const cell = within(cellOf(name, column))
  await userEvent.click(cell.getByRole('button', { name: /^(Preço|Estoque):/ }))
  const input = cell.getByRole('textbox', { name: label })
  await userEvent.clear(input)
  await userEvent.type(input, text)
  return input
}

export const EditReportsThePrice: Story = {
  play: async ({ args }) => {
    await editCell(shirt.name, priceColumn, 'Preço', '95,50')
    await userEvent.keyboard('{Enter}')
    await expect(args.onAction).toHaveBeenCalledTimes(1)
    await expect(args.onAction).toHaveBeenCalledWith({
      field: 'price',
      id: shirt.id,
      type: 'edit',
      value: 95.5,
    })
    await expect(args.onStateChange).not.toHaveBeenCalled()
  },
  tags: ['!dev', '!autodocs'],
}

export const InvalidValueReportsNothing: Story = {
  play: async ({ args }) => {
    const input = await editCell(shirt.name, stockColumn, 'Estoque', '1,5')
    await expect(input).toHaveAttribute('aria-invalid', 'true')
    await expect(
      within(cellOf(shirt.name, stockColumn)).getByText(
        'Use um número inteiro.',
      ),
    ).toBeVisible()
    await userEvent.keyboard('{Enter}')
    await userEvent.keyboard('{Escape}')
    await expect(args.onAction).not.toHaveBeenCalled()
  },
  tags: ['!dev', '!autodocs'],
}

export const DraftAndErrorFromTheRecords: Story = {
  args: {
    records: rows.map((row) =>
      row.id === boots.id
        ? inventoryRowOf(
            boots,
            { price: 450 },
            { stock: 'O estoque não pode ser negativo.' },
          )
        : row,
    ),
    unsavedCount: 1,
  },
  play: async () => {
    const price = cellOf(boots.name, priceColumn)
    await expect(price.querySelector('[data-changed]')).not.toBeNull()
    await expect(within(price).getByText('Alterado')).toBeInTheDocument()
    await expect(within(price).getByText('R$ 450,00')).toBeVisible()
    const stock = cellOf(boots.name, stockColumn)
    await expect(stock).toHaveAttribute('data-invalid')
    await expect(
      within(stock).getByText('O estoque não pode ser negativo.'),
    ).toBeVisible()
    await expect(stock.querySelector('[data-changed]')).toBeNull()
    await expect(screen.getByText('1 alteração não salva')).toBeVisible()
  },
  tags: ['!dev', '!autodocs'],
}

export const VisibilityReportsAnEdit: Story = {
  play: async ({ args }) => {
    await userEvent.click(
      screen.getByRole('switch', { name: `Mostrar ${boots.name} na loja` }),
    )
    await expect(args.onAction).toHaveBeenCalledWith({
      field: 'visible',
      id: boots.id,
      type: 'edit',
      value: true,
    })
  },
  tags: ['!dev', '!autodocs'],
}

export const RowMenuRunsAnAction: Story = {
  play: async ({ args }) => {
    await expect(
      screen.queryByRole('button', { name: `Abrir ${shirt.name}` }),
    ).toBeNull()
    await userEvent.click(
      screen.getByRole('button', { name: `Ações de ${shirt.name}` }),
    )
    await userEvent.click(
      await screen.findByRole('menuitem', { name: 'Arquivar' }),
    )
    await expect(args.onAction).toHaveBeenCalledWith({
      action: 'archive',
      ids: [shirt.id],
      type: 'run',
    })
    await expect(args.onStateChange).not.toHaveBeenCalled()
  },
  tags: ['!dev', '!autodocs'],
}

export const ToolbarReportsSearchFilterAndCreate: Story = {
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement)
    await userEvent.type(
      canvas.getByRole('searchbox', { name: 'Buscar produtos' }),
      'b{Enter}',
    )
    await expect(args.onAction).toHaveBeenLastCalledWith({
      event: 'search',
      payload: 'b',
      type: 'event',
    })

    await userEvent.click(canvas.getByRole('button', { name: 'Exibição' }))
    await userEvent.click(
      await screen.findByRole('menuitem', { name: /^Status/ }),
    )
    await userEvent.click(
      await screen.findByRole('menuitemradio', { name: 'Rascunho' }),
    )
    await expect(args.onStateChange).toHaveBeenLastCalledWith(
      expect.objectContaining({ filters: { status: 'draft' } }),
      { filter: 'status', type: 'filter', value: 'draft' },
    )
    await userEvent.keyboard('{Escape}')
    await userEvent.keyboard('{Escape}')
    await waitFor(() => expect(screen.queryByRole('menu')).toBeNull())

    await userEvent.click(
      canvas.getByRole('button', { name: 'Adicionar produto' }),
    )
    await expect(args.onAction).toHaveBeenLastCalledWith({ type: 'create' })
  },
  tags: ['!dev', '!autodocs'],
}

export const SaveBarReportsSaveAndDiscard: Story = {
  args: { unsavedCount: 2 },
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByText('2 alterações não salvas')).toBeVisible()
    await userEvent.click(canvas.getByRole('button', { name: 'Descartar' }))
    await expect(args.onAction).toHaveBeenLastCalledWith({
      event: 'discard',
      payload: null,
      type: 'event',
    })
    await userEvent.click(
      canvas.getByRole('button', { name: 'Salvar alterações' }),
    )
    await expect(args.onAction).toHaveBeenLastCalledWith({
      event: 'save',
      payload: null,
      type: 'event',
    })
  },
  tags: ['!dev', '!autodocs'],
}

export const NoSaveBarWithoutACount: Story = {
  args: { search: undefined, unsavedCount: undefined },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.queryByText('Todas as alterações salvas')).toBeNull()
    await expect(canvas.queryByRole('searchbox')).toBeNull()
  },
  tags: ['!dev', '!autodocs'],
}

type Drafts = Readonly<Record<string, InventoryDraft>>

function InventoryWithDrafts(props: Inventory1Props) {
  const [drafts, setDrafts] = useState<Drafts>({})
  const [errors, setErrors] = useState<
    Readonly<Record<string, InventoryCellErrors>>
  >({})
  const records = useMemo(
    () =>
      products.map((product) =>
        inventoryRowOf(product, drafts[product.id], errors[product.id]),
      ),
    [drafts, errors],
  )
  return (
    <Inventory1
      definition={inventory1DefinitionPtBr}
      locale="pt-BR"
      {...props}
      onAction={(action) => {
        props.onAction?.(action)
        if (action.type === 'event' && action.event === 'discard') {
          setDrafts({})
          setErrors({})
        }
        if (action.type !== 'edit' || action.field === 'visible') return
        const product = products.find((item) => item.id === action.id)
        if (!product) return
        const { [action.field]: _previous, ...rest } = drafts[action.id] ?? {}
        const draft =
          action.value === product[action.field]
            ? rest
            : { ...rest, [action.field]: action.value }
        setDrafts({ ...drafts, [action.id]: draft })
      }}
      records={records}
      unsavedCount={Object.values(drafts).flatMap(Object.keys).length}
    />
  )
}

export const DraftsKeptByTheConsumer: Story = {
  play: async () => {
    await editCell(boots.name, stockColumn, 'Estoque', '5')
    await userEvent.keyboard('{Enter}')
    await expect(await screen.findByText('1 alteração não salva')).toBeVisible()
    const stock = cellOf(boots.name, stockColumn)
    await expect(stock.querySelector('[data-changed]')).not.toBeNull()
    await expect(stock.querySelector('[data-low-stock]')).not.toBeNull()

    await editCell(boots.name, stockColumn, 'Estoque', String(boots.stock))
    await userEvent.keyboard('{Enter}')
    await expect(
      await screen.findByText('Todas as alterações salvas'),
    ).toBeVisible()
    await expect(
      cellOf(boots.name, stockColumn).querySelector('[data-low-stock]'),
    ).toBeNull()
  },
  render: (args) => <InventoryWithDrafts locale="pt-BR" {...args} />,
  tags: ['!dev', '!autodocs'],
}

export const SavedValuesComeBack: Story = {
  ...freshStory(inventoryResource),
  play: async () => {
    await screen.findByText(boots.name)
    await editCell(boots.name, stockColumn, 'Estoque', '5')
    await userEvent.keyboard('{Enter}')
    await userEvent.click(
      await screen.findByRole('button', { name: 'Salvar alterações' }),
    )
    await screen.findByText('Todas as alterações salvas')
    await userEvent.click(
      screen.getByRole('button', { name: 'Recarregar a página' }),
    )
    await screen.findByText(boots.name)
    await expect(cellOf(boots.name, stockColumn)).toHaveTextContent('5')
  },
  render: () => (
    <Reloadable>
      <InventoryScreen />
    </Reloadable>
  ),
}

export const Inventory1SavesThePreference: Story = savedPreferenceStory(
  inventoryResource,
  { pageSize: 50 },
  Default,
)
