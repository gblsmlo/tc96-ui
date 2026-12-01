import type { Meta, StoryObj } from '@storybook/react-vite'
import { Legal } from '@tc96/ui/blocks/data/legal'
import { expect, fn, screen, userEvent, waitFor, within } from 'storybook/test'
import { deadlines, owners, publications } from './fixtures/legal.ts'

interface BehaviorArgs {
  onConfirm: (recordId: string) => void
  onDiscard: (recordIds: string[]) => void
  onKindChange: (kindId: string | null) => void
  onLoadMore: () => void
  onReject: (recordId: string) => void
}

const meta = {
  args: {
    onConfirm: fn(),
    onDiscard: fn(),
    onKindChange: fn(),
    onLoadMore: fn(),
    onReject: fn(),
  },
  parameters: { layout: 'fullscreen' },
  tags: ['!autodocs'],
  title: 'Blocks/Data/Legal/Behavior',
} satisfies Meta<BehaviorArgs>

export default meta

type Story = StoryObj<BehaviorArgs>

const kinds = [
  { id: 'replica', label: 'Réplica' },
  { id: 'contestacao', label: 'Contestação' },
]

const rowOf = async (canvasElement: HTMLElement, title: string) => {
  const cell = await within(canvasElement).findByText(title)
  const row = cell.closest('tr')
  if (!row) throw new Error(`No row for ${title}`)
  return within(row)
}

export const RecordActionsReportTheirRecord: Story = {
  play: async ({ args, canvasElement }) => {
    const proposed = await rowOf(
      canvasElement,
      'Manifestação sobre laudo pericial',
    )
    await userEvent.click(proposed.getByRole('button', { name: 'Confirmar' }))
    await expect(args.onConfirm).toHaveBeenCalledWith('prazo-604')
    await userEvent.click(proposed.getByRole('button', { name: 'Rejeitar' }))
    await expect(args.onReject).toHaveBeenCalledWith('prazo-604')

    const drafting = await rowOf(canvasElement, 'Réplica à contestação')
    await expect(
      drafting.queryByRole('group', { name: 'Ações de Réplica à contestação' }),
    ).toBeNull()
  },
  render: (args) => (
    <div className="p-6">
      <Legal
        context="deadlines"
        owners={owners}
        recordActions={(record) =>
          record.status === 'proposed'
            ? [
                {
                  id: 'confirm',
                  label: 'Confirmar',
                  onSelect: () => args.onConfirm(record.id),
                },
                {
                  id: 'reject',
                  label: 'Rejeitar',
                  onSelect: () => args.onReject(record.id),
                },
              ]
            : []
        }
        records={deadlines}
      />
    </div>
  ),
}

export const SelectionActionsJoinTheActionBar: Story = {
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement)
    await userEvent.click(
      await canvas.findByRole('checkbox', { name: 'Selecionar Intimação' }),
    )
    await userEvent.click(
      await screen.findByRole('button', { name: 'Descartar' }),
    )
    await expect(args.onDiscard).toHaveBeenCalledWith(['pub-701'])
    await waitFor(() =>
      expect(screen.queryByRole('button', { name: 'Descartar' })).toBeNull(),
    )
  },
  render: (args) => (
    <div className="p-6">
      <Legal
        context="publications"
        records={publications}
        selectionActions={(records) => [
          {
            id: 'discard',
            label: 'Descartar',
            onSelect: () => args.onDiscard(records.map(({ id }) => id)),
            variant: 'destructive',
          },
        ]}
      />
    </div>
  ),
}

export const SelectionNoticeExplainsADisabledAction: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await userEvent.click(
      await canvas.findByRole('checkbox', { name: 'Selecionar Intimação' }),
    )
    await expect(
      await screen.findByText('Só publicações sem processo são descartadas.'),
    ).toBeVisible()
    await expect(
      screen.getByRole('button', { name: 'Descartar' }),
    ).toBeDisabled()
  },
  render: () => (
    <div className="p-6">
      <Legal
        context="publications"
        records={publications}
        selectionActions={(records) => [
          {
            disabled: records.some((record) => record.lawsuitTitle !== null),
            id: 'discard',
            label: 'Descartar',
            onSelect: () => undefined,
          },
        ]}
        selectionNotice={(records) =>
          records.some((record) => record.lawsuitTitle !== null)
            ? 'Só publicações sem processo são descartadas.'
            : undefined
        }
      />
    </div>
  ),
}

export const ExtraFilterReportsTheChosenOption: Story = {
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement)
    await userEvent.click(
      await canvas.findByRole('button', { name: 'Exibição' }),
    )
    await userEvent.click(
      await screen.findByRole('menuitem', { name: /^Tipo de prazo/ }),
    )
    await userEvent.click(
      await screen.findByRole('menuitemradio', { name: 'Réplica' }),
    )
    await expect(args.onKindChange).toHaveBeenCalledWith('replica')
  },
  render: (args) => (
    <div className="p-6">
      <Legal
        context="deadlines"
        filters={[
          {
            id: 'kind',
            label: 'Tipo de prazo',
            onValueChange: args.onKindChange,
            options: kinds,
            value: null,
          },
        ]}
        records={deadlines}
      />
    </div>
  ),
}

export const ViewsLimitTheOfferedQueues: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await userEvent.click(await canvas.findByRole('button', { name: 'Todos' }))
    const list = await screen.findByRole('group', { name: 'Visões' })
    const names = within(list)
      .getAllByRole('button')
      .map((item) => item.textContent)
    await expect(names).toEqual(['Minha fila', 'Todos'])
  },
  render: () => (
    <div className="p-6">
      <Legal context="deadlines" records={deadlines} views={['mine', 'all']} />
    </div>
  ),
}

export const LoadMoreAsksForTheNextItems: Story = {
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement)
    await userEvent.click(
      await canvas.findByRole('button', { name: 'Carregar mais' }),
    )
    await expect(args.onLoadMore).toHaveBeenCalledTimes(1)
  },
  render: (args) => (
    <div className="p-6">
      <Legal
        context="deadlines"
        hasMore
        onLoadMore={args.onLoadMore}
        records={deadlines}
      />
    </div>
  ),
}

export const LoadMoreErrorOffersAnotherTry: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(await canvas.findByRole('alert')).toHaveTextContent(
      'Não foi possível carregar mais itens.',
    )
    await expect(
      canvas.getByRole('button', { name: 'Carregar mais' }),
    ).toBeEnabled()
  },
  render: (args) => (
    <div className="p-6">
      <Legal
        context="deadlines"
        loadMoreError
        onLoadMore={args.onLoadMore}
        records={deadlines}
      />
    </div>
  ),
}
