import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  KanbanCard,
  KanbanCardAction,
  KanbanCardActionButton,
  KanbanCardBody,
  KanbanCardControl,
  KanbanCardDescription,
  KanbanCardField,
  KanbanCardFieldLabel,
  KanbanCardFieldValue,
  KanbanCardFooter,
  KanbanCardHeader,
  KanbanCardOpenTrigger,
  KanbanCardTitle,
} from '@tc96/patterns'
import { expect, fn, userEvent, waitFor, within } from 'storybook/test'
import { Slot } from '../../test-utils/anatomy-slot'
import { initialDeals } from '../collection/fixtures/deals'
import { KanbanCardCanvas } from './kanban-card-canvas.tsx'
import {
  type KanbanCardControls,
  kanbanCardControlArgs,
} from './kanban-card-controls.ts'
import {
  ComposedKanbanCard,
  DealCardExample,
  type SubTaskDraft,
  SubTasksCardExample,
  TaskCardExample,
} from './kanban-card-layouts.tsx'

interface KanbanCardStoryArgs extends KanbanCardControls {
  onCreateSubTask: (subTask: SubTaskDraft) => void
  onOpen: () => void
  onSubTaskChange: (id: string, completed: boolean) => void
}

const meta = {
  args: {
    ...kanbanCardControlArgs,
    onCreateSubTask: fn(),
    onOpen: fn(),
    onSubTaskChange: fn(),
  },
  component: KanbanCard,
  decorators: [KanbanCardCanvas],
  render: ({ onCreateSubTask, onOpen, onSubTaskChange, ...controls }) => (
    <ComposedKanbanCard {...controls} />
  ),
  subcomponents: {
    KanbanCardAction,
    KanbanCardActionButton,
    KanbanCardBody,
    KanbanCardControl,
    KanbanCardDescription,
    KanbanCardField,
    KanbanCardFieldLabel,
    KanbanCardFieldValue,
    KanbanCardFooter,
    KanbanCardHeader,
    KanbanCardOpenTrigger,
    KanbanCardTitle,
  },
  title: 'Patterns/KanbanCard',
} satisfies Meta<KanbanCardStoryArgs>

export default meta

type Story = StoryObj<KanbanCardStoryArgs>

export const Default: Story = {}

export const Minimal: Story = {
  args: { display: 'minimal' },
}

export const Loading: Story = {
  args: { loading: true },
}

export const Selected: Story = {
  args: { selected: true },
}

export const Dimmed: Story = {
  args: { dimmed: true },
}

export const TitleOnly: Story = {
  args: {
    description: false,
    fields: false,
    footer: false,
    menu: false,
  },
}

export const WithoutBody: Story = {
  args: { fields: false },
}

export const WithoutFooter: Story = {
  args: { footer: false },
}

export const WithoutOpenTrigger: Story = {
  args: { openTrigger: false },
}

export const Deal: Story = {
  render: ({ onOpen }) => <DealCardExample onOpen={onOpen} />,
}

export const Task: Story = {
  render: () => <TaskCardExample />,
}

export const WithSubTasks: Story = {
  render: ({ onCreateSubTask, onOpen, onSubTaskChange }) => (
    <SubTasksCardExample
      onCreateSubTask={onCreateSubTask}
      onOpen={onOpen}
      onSubTaskChange={onSubTaskChange}
    />
  ),
}

export const Anatomy: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => (
    <KanbanCard interactive>
      <KanbanCardOpenTrigger aria-label="OpenTrigger" />
      <KanbanCardHeader>
        <KanbanCardTitle>
          <Slot name="Title" />
        </KanbanCardTitle>
        <KanbanCardDescription>
          <Slot name="Description" />
        </KanbanCardDescription>
        <KanbanCardAction>
          <Slot name="Action" />
        </KanbanCardAction>
      </KanbanCardHeader>
      <KanbanCardBody>
        <KanbanCardField>
          <KanbanCardFieldLabel>
            <Slot name="FieldLabel" />
          </KanbanCardFieldLabel>
          <KanbanCardFieldValue>
            <Slot name="FieldValue" />
          </KanbanCardFieldValue>
        </KanbanCardField>
      </KanbanCardBody>
      <KanbanCardFooter>
        <KanbanCardControl>
          <Slot name="Control" />
        </KanbanCardControl>
      </KanbanCardFooter>
    </KanbanCard>
  ),
  play: async ({ canvasElement }) => {
    await expect(
      [...canvasElement.querySelectorAll('[data-slot^="kanban-card-"]')].map(
        (node) => node.getAttribute('data-slot'),
      ),
    ).toEqual([
      'kanban-card-open-trigger',
      'kanban-card-field',
      'kanban-card-field-label',
      'kanban-card-field-value',
      'kanban-card-control',
    ])
  },
}

const [deal] = initialDeals

export const CardIsAnArticle: Story = {
  tags: ['!dev', '!autodocs'],
  play: async ({ canvasElement }) => {
    const card = within(canvasElement).getByRole('article')

    await expect(card).toHaveAttribute('data-slot', 'card')
    await expect(card).toHaveAttribute('data-interactive')
    await expect(canvasElement.querySelector('button button')).toBeNull()
  },
}

export const OpenTriggerOpensTheCard: Story = {
  tags: ['!dev', '!autodocs'],
  render: ({ onOpen }) => <DealCardExample onOpen={onOpen} />,
  play: async ({ args, canvasElement }) => {
    const trigger = within(canvasElement).getByRole('button', {
      name: `Abrir negócio ${deal?.company}`,
    })

    await userEvent.click(trigger)
    await expect(args.onOpen).toHaveBeenCalledOnce()

    trigger.focus()
    await userEvent.keyboard('{Enter}')
    await expect(args.onOpen).toHaveBeenCalledTimes(2)
  },
}

export const InteractiveFieldKeepsItsClick: Story = {
  tags: ['!dev', '!autodocs'],
  render: ({ onOpen }) => <DealCardExample onOpen={onOpen} />,
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement)
    const body = within(canvasElement.ownerDocument.body)

    await userEvent.click(canvas.getByRole('combobox', { name: /^Etapa/ }))
    await userEvent.click(await body.findByRole('option', { name: 'Ganho' }))

    await expect(
      canvas.getByRole('combobox', { name: /^Etapa/ }),
    ).toHaveTextContent('Ganho')
    await waitFor(() => expect(body.queryByRole('listbox')).toBeNull())
    await expect(args.onOpen).not.toHaveBeenCalled()
  },
}

export const ControlsKeepTheirClick: Story = {
  tags: ['!dev', '!autodocs'],
  render: ({ onOpen }) => <DealCardExample onOpen={onOpen} />,
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement)
    const body = within(canvasElement.ownerDocument.body)

    await userEvent.click(
      canvas.getByRole('button', { name: 'Mais ações do negócio' }),
    )
    await expect(
      await body.findByRole('menuitem', { name: 'Editar negócio' }),
    ).toBeVisible()
    await userEvent.keyboard('{Escape}')
    await waitFor(() => expect(body.queryByRole('menu')).toBeNull())

    await userEvent.click(canvas.getByRole('button', { name: 'Notas: 1' }))
    await expect(
      await body.findByRole('menuitem', { name: 'Criar nota' }),
    ).toBeVisible()
    await userEvent.keyboard('{Escape}')
    await waitFor(() => expect(body.queryByRole('menu')).toBeNull())

    await expect(args.onOpen).not.toHaveBeenCalled()
  },
}

export const SubTasksMenuAndChecklist: Story = {
  tags: ['!dev', '!autodocs'],
  render: ({ onCreateSubTask, onOpen, onSubTaskChange }) => (
    <SubTasksCardExample
      onCreateSubTask={onCreateSubTask}
      onOpen={onOpen}
      onSubTaskChange={onSubTaskChange}
    />
  ),
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement)
    const body = within(canvasElement.ownerDocument.body)
    const count = canvas.getByRole('button', {
      name: 'Subtarefas de Lançar o site',
    })

    await expect(count).toHaveTextContent('1/3')
    await expect(canvas.queryByText('Revisar textos')).toBeNull()

    await userEvent.click(count)
    await expect(await body.findAllByRole('menuitem')).toHaveLength(2)
    await userEvent.click(
      body.getByRole('menuitem', { name: 'Criar subtarefa' }),
    )
    const create = within(await body.findByRole('dialog'))
    await userEvent.type(
      create.getByRole('textbox', { name: 'Título da subtarefa' }),
      'Testar formulário',
    )
    await userEvent.click(create.getByRole('button', { name: 'Cancelar' }))
    await waitFor(() => expect(body.queryByRole('dialog')).toBeNull())
    await expect(args.onCreateSubTask).not.toHaveBeenCalled()

    await userEvent.click(count)
    await userEvent.click(
      await body.findByRole('menuitem', { name: 'Criar subtarefa' }),
    )
    const retry = within(await body.findByRole('dialog'))
    await userEvent.type(
      retry.getByRole('textbox', { name: 'Título da subtarefa' }),
      'Testar formulário',
    )
    await userEvent.click(
      retry.getByRole('button', { name: 'Criar subtarefa' }),
    )
    await expect(args.onCreateSubTask).toHaveBeenCalledOnce()
    await expect(args.onCreateSubTask).toHaveBeenCalledWith({
      assignee: 'Ana Lima',
      title: 'Testar formulário',
    })
    await waitFor(() => expect(body.queryByRole('dialog')).toBeNull())

    await userEvent.click(count)
    await userEvent.click(
      await body.findByRole('menuitem', { name: 'Ver subtarefas' }),
    )
    const dialog = within(
      await body.findByRole('dialog', { name: 'Lançar o site' }),
    )
    await waitFor(() =>
      expect(dialog.getByPlaceholderText('Adicionar subtarefa')).toBeVisible(),
    )
    await userEvent.click(
      dialog.getByRole('checkbox', { name: 'Publicar páginas' }),
    )
    await expect(args.onSubTaskChange).toHaveBeenCalledWith('s2', true)
    await userEvent.click(dialog.getByRole('button', { name: 'Fechar' }))
    await waitFor(() => expect(body.queryByRole('dialog')).toBeNull())
    await expect(args.onOpen).not.toHaveBeenCalled()
  },
}

export const MinimalHidesDescriptionBodyAndFooter: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => (
    <ComposedKanbanCard {...kanbanCardControlArgs} display="minimal" />
  ),
  play: async ({ canvasElement }) => {
    const card = within(canvasElement).getByRole('article')

    await expect(card).toHaveAttribute('data-display', 'minimal')
    await expect(within(card).getByText('Primeiro card')).toBeVisible()
    await expect(
      within(card).getByText('Descrição curta do card.'),
    ).not.toBeVisible()
    await expect(within(card).getByText('Valor')).not.toBeVisible()
    await expect(
      within(card).queryByRole('button', { name: /^Notas de/ }),
    ).toBeNull()
  },
}
