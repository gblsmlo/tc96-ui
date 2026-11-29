import type { Meta, StoryObj } from '@storybook/react-vite'
import { RecordGroup, RecordGroupItem } from '@tc96/ui/patterns'
import { expect, fn, screen, userEvent, within } from 'storybook/test'

const onAdd = fn()
const onSelect = fn()
const onViewAll = fn()

const meta = {
  decorators: [
    (Story) => (
      <div className="w-105 max-w-full">
        <Story />
      </div>
    ),
  ],
  tags: ['!autodocs'],
  title: 'Patterns/Records/Group/Behavior',
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

export const Count: Story = {
  parameters: {
    docs: {
      description: {
        story:
          '`count` sits after the title inside the trigger, muted and `tabular-nums`, so the region and the trigger read it with the title; it hides while `loading`.',
      },
    },
  },
  render: () => (
    <div className="flex flex-col gap-4">
      <RecordGroup count={2} title="Notas">
        <RecordGroupItem title="Primeira reunião" />
        <RecordGroupItem title="Proposta enviada" />
      </RecordGroup>
      <RecordGroup
        count={2}
        loading
        loadingLabel="Carregando"
        title="Tarefas"
      />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)

    await expect(
      canvas.getByRole('region', { name: 'Notas 2' }),
    ).toBeInTheDocument()
    await expect(
      canvasElement.querySelector('[data-slot="record-group-count"]'),
    ).toHaveTextContent('2')
    await expect(
      canvas.getByRole('region', { name: 'Tarefas' }),
    ).toBeInTheDocument()
  },
}

export const EmptyAndError: Story = {
  parameters: {
    docs: {
      description: {
        story:
          '`emptyLabel` renders as muted text while `empty`; `error` renders as an alert at the top of the body and wins over `empty`, so the group with an error opens and shows no empty text.',
      },
    },
  },
  render: () => (
    <div className="flex flex-col gap-4">
      <RecordGroup defaultOpen empty emptyLabel="Nenhuma nota" title="Notas" />
      <RecordGroup
        empty
        emptyLabel="Nenhum documento"
        error="Não foi possível carregar os documentos."
        title="Documentos"
      />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const notes = canvas.getByRole('region', { name: 'Notas' })
    const documents = canvas.getByRole('region', { name: 'Documentos' })

    await expect(notes).toHaveAttribute('data-empty', 'true')
    await userEvent.click(within(notes).getByRole('button', { name: 'Notas' }))
    await expect(within(notes).getByText('Nenhuma nota')).toBeVisible()

    await expect(documents).not.toHaveAttribute('data-empty')
    await expect(within(documents).getByRole('alert')).toHaveTextContent(
      'Não foi possível carregar os documentos.',
    )
    await expect(within(documents).queryByText('Nenhum documento')).toBeNull()
  },
}

export const ActionOrder: Story = {
  parameters: {
    docs: {
      description: {
        story:
          'The header actions keep one order: a block command passed in `actions`, then View all, the filter and add, each only with its prop. Add is a `+` button named by its label.',
      },
    },
  },
  render: () => (
    <RecordGroup
      actions={<span data-slot="custom-action">Ação</span>}
      add={{ label: 'Nova nota', onClick: onAdd }}
      count={1}
      filter={{ label: 'Filtrar' }}
      title="Notas"
      viewAll={{ label: 'Ver tudo', onClick: onViewAll }}
    >
      <RecordGroupItem title="Primeira reunião" />
    </RecordGroup>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)

    await expect(
      Array.from(
        canvasElement.querySelectorAll(
          '[data-slot="record-group-actions"] > [data-slot]',
        ),
        (action) => action.getAttribute('data-slot'),
      ),
    ).toEqual([
      'custom-action',
      'record-group-view-all',
      'record-group-filter-trigger',
      'button',
    ])
    await userEvent.click(canvas.getByRole('button', { name: 'Ver tudo' }))
    await expect(onViewAll).toHaveBeenCalled()
    await userEvent.click(canvas.getByRole('button', { name: 'Nova nota' }))
    await expect(onAdd).toHaveBeenCalled()
  },
}

export const AddMenu: Story = {
  parameters: {
    docs: {
      description: {
        story:
          'With `items` the `+` opens a menu of the types the group can add, the same `Menu` popover as the filter, and reports the chosen id through `onSelect`; an empty `items` list renders no `+`.',
      },
    },
  },
  render: () => (
    <div className="flex flex-col gap-4">
      <RecordGroup
        add={{
          items: [
            { id: 'task', label: 'Nova tarefa' },
            { id: 'deadline', label: 'Novo prazo' },
          ],
          label: 'Adicionar à agenda',
          onSelect,
        }}
        title="Agenda"
      />
      <RecordGroup
        add={{ items: [], label: 'Adicionar contato', onSelect }}
        title="Contatos"
      />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)

    await expect(
      canvas.queryByRole('button', { name: 'Adicionar contato' }),
    ).toBeNull()
    await userEvent.click(
      canvas.getByRole('button', { name: 'Adicionar à agenda' }),
    )
    await expect(
      await screen.findByRole('menu', { name: 'Adicionar à agenda' }),
    ).toBeVisible()
    await userEvent.click(screen.getByRole('menuitem', { name: 'Novo prazo' }))
    await expect(onSelect).toHaveBeenCalledWith('deadline')
  },
}
