import type { Meta, StoryObj } from '@storybook/react-vite'
import { ChecklistGroup, type ChecklistItem } from '@tc96/patterns'
import { useState } from 'react'
import { expect, fn, screen, userEvent, waitFor, within } from 'storybook/test'
import { ChecklistCanvas } from './checklist-canvas.tsx'
import {
  type ChecklistGroupControls,
  checklistGroupControlArgs,
} from './checklist-controls.ts'
import {
  authorOptions,
  checklistMetaArgs,
  dealTasks,
  sampleItems,
  subtaskItems,
} from './checklist-data.ts'
import {
  ComposedChecklistGroup,
  StatefulChecklistGroup,
  useStatusFilter,
} from './checklist-layouts.tsx'

const ignore = () => undefined

const meta = {
  args: checklistMetaArgs,
  component: ChecklistGroup,
  decorators: [ChecklistCanvas],
  tags: ['!autodocs'],
  title: 'Patterns/Checklist/ChecklistGroup',
} satisfies Meta<typeof ChecklistGroup>

export default meta

type Story = StoryObj<typeof meta>

const composed =
  (extra: Partial<ChecklistGroupControls> = {}): Story['render'] =>
  (args) => (
    <ComposedChecklistGroup
      {...checklistGroupControlArgs}
      {...extra}
      addLabel={args.addLabel ?? checklistGroupControlArgs.addLabel}
      creating={args.creating ?? false}
      density={args.density ?? checklistGroupControlArgs.density}
      emptyState={args.emptyState ?? checklistGroupControlArgs.emptyState}
      readOnly={args.readOnly ?? false}
      title={typeof args.title === 'string' ? args.title : ''}
    />
  )

export const Default: Story = {
  render: function Default() {
    const [items, setItems] = useState<ChecklistItem[]>(() =>
      sampleItems({ author: true, dueDate: true }),
    )
    const [newItemTitle, setNewItemTitle] = useState('')
    const update = (id: string, change: Partial<ChecklistItem>) =>
      setItems((current) =>
        current.map((item) => (item.id === id ? { ...item, ...change } : item)),
      )

    return (
      <ChecklistGroup
        addLabel={'Adicionar etapas'}
        ariaLabel="Etapas"
        authorOptions={authorOptions}
        creating={false}
        density={'md'}
        emptyState={'draft'}
        items={items}
        newItemTitle={newItemTitle}
        onCreate={(created, completed) => {
          setItems((current) => [
            ...current,
            { completed, id: `item-${current.length + 1}`, title: created },
          ])
          setNewItemTitle('')
        }}
        onItemAuthorChange={(id, authorId) => update(id, { authorId })}
        onItemCompletionChange={(id, completed) => update(id, { completed })}
        onItemDelete={(id) =>
          setItems((current) => current.filter((item) => item.id !== id))
        }
        onItemDueDateChange={(id, dueDate) => update(id, { dueDate })}
        onItemMove={(id, targetIndex) =>
          setItems((current) => {
            const moving = current.find((item) => item.id === id)
            if (!moving) return current
            const rest = current.filter((item) => item.id !== id)
            return [
              ...rest.slice(0, targetIndex),
              moving,
              ...rest.slice(targetIndex),
            ]
          })
        }
        onItemRename={(id, renamed) => update(id, { title: renamed })}
        onNewItemTitleChange={setNewItemTitle}
        readOnly={false}
        title={null}
      />
    )
  },
}

export const DensitySm: Story = {
  args: { density: 'sm' },
  name: 'Density sm',
  render: composed(),
}

export const ReadOnly: Story = {
  args: { readOnly: true },
  render: composed(),
}

export const Empty: Story = {
  render: composed({ empty: true }),
}

export const EmptyAddButton: Story = {
  args: {
    addLabel: 'Adicionar subtarefas',
    emptyState: 'add-button',
    title: 'Subtarefas',
  },
  render: composed({ empty: true }),
}

export const WithoutMetadata: Story = {
  render: composed({ author: false, dueDate: false }),
}

export const WithFeedback: Story = {
  render: composed({
    feedback: 'Não foi possível salvar a última alteração.',
  }),
}

export const TitlesAsButtons: Story = {
  render: composed({ openable: true }),
}

const DealTasksChecklist = ({ readOnly = false }: { readOnly?: boolean }) => {
  const status = useStatusFilter('Filtrar tasks')

  return (
    <StatefulChecklistGroup
      addLabel="Adicionar task"
      ariaLabel="Tasks"
      authorOptions={authorOptions}
      density={readOnly ? 'md' : 'sm'}
      filter={status.filter}
      initialItems={dealTasks()}
      onItemClick={() => undefined}
      readOnly={readOnly}
      timeZone="UTC"
      title="Tasks"
      visibleItems={status.visibleItems}
    />
  )
}

export const DealTasks: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <DealTasksChecklist />,
  play: async ({ canvasElement }) => {
    const tasks = within(
      within(canvasElement).getByRole('region', { name: /^Tasks/ }),
    )
    await expect(
      tasks.getByRole('button', { name: 'Abrir Ligar amanhã' }),
    ).toBeVisible()
    await expect(tasks.getByText('0/3')).toBeVisible()
    await expect(
      tasks.getByRole('button', { name: 'Filtrar tasks' }),
    ).toBeVisible()
    await expect(
      tasks.getByRole('button', { name: 'Adicionar task' }),
    ).toBeEnabled()
  },
}

export const ReadOnlyTasks: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <DealTasksChecklist readOnly />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getAllByRole('checkbox')).toHaveLength(3)
    await expect(canvas.getAllByText('Today')).toHaveLength(2)
    await expect(
      canvas.getByRole('button', { name: 'Filtrar tasks' }),
    ).toBeEnabled()
    await expect(
      canvas.getByRole('button', { name: 'Adicionar task' }),
    ).toBeDisabled()
  },
}

const SubtasksChecklist = () => {
  const status = useStatusFilter('Filtrar subtarefas')

  return (
    <StatefulChecklistGroup
      addLabel="Adicionar subtarefas"
      ariaLabel="Subtarefas"
      authorOptions={authorOptions}
      filter={status.filter}
      initialItems={subtaskItems}
      title="Subtarefas"
      visibleItems={status.visibleItems}
    />
  )
}

export const Subtasks: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <SubtasksChecklist />,
  play: async ({ canvasElement }) => {
    const group = within(
      within(canvasElement).getByRole('region', { name: /^Subtarefas/ }),
    )
    await expect(group.getByText('2/6')).toBeVisible()
    await expect(
      group.getByRole('checkbox', { name: 'Criar o endpoint de validação' }),
    ).toBeChecked()
    await expect(
      group.getByRole('button', { name: 'Filtrar subtarefas' }),
    ).toBeVisible()
    await expect(
      group.getByRole('button', { name: 'Adicionar subtarefas' }),
    ).toBeVisible()
  },
}

const submitDraft = async (canvasElement: HTMLElement) => {
  within(canvasElement).getByRole('textbox', { name: 'Novo item' }).focus()
  await userEvent.keyboard('{Enter}')
}

const triggerSelector = '[data-slot="checklist-trigger"]'

export const AddButtonOpensFocusedDraft: Story = {
  tags: ['!dev', '!autodocs'],
  args: { emptyState: 'add-button', items: [] },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const trigger = canvas.getByRole('button', { name: 'Adicionar etapas' })

    await expect(canvas.getAllByRole('button')).toHaveLength(1)
    await expect(canvas.queryByRole('region')).toBeNull()
    await expect(canvas.queryByRole('list')).toBeNull()
    await expect(canvas.queryByRole('textbox')).toBeNull()

    await userEvent.click(trigger)
    await expect(canvas.getByRole('region', { name: 'Etapas' })).toBeVisible()
    const input = canvas.getByRole('textbox', { name: 'Novo item' })
    await waitFor(() => expect(input).toHaveFocus())
    await expect(canvasElement.querySelector(triggerSelector)).toBeNull()
  },
}

export const EscapeOnEmptyDraftRestoresAddButton: Story = {
  tags: ['!dev', '!autodocs'],
  args: { emptyState: 'add-button', items: [] },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)

    await userEvent.click(
      canvas.getByRole('button', { name: 'Adicionar etapas' }),
    )
    await waitFor(() =>
      expect(canvas.getByRole('textbox', { name: 'Novo item' })).toHaveFocus(),
    )

    await userEvent.keyboard('{Escape}')
    await waitFor(() => expect(canvas.queryByRole('region')).toBeNull())
    await expect(canvas.queryByRole('textbox')).toBeNull()
    await expect(canvas.getAllByRole('button')).toHaveLength(1)
    await waitFor(() =>
      expect(
        canvas.getByRole('button', { name: 'Adicionar etapas' }),
      ).toHaveFocus(),
    )
  },
}

export const ItemsReplaceTheAddButton: Story = {
  tags: ['!dev', '!autodocs'],
  args: { emptyState: 'add-button' },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)

    const region = canvas.getByRole('region', { name: /^Etapas/ })
    const heading = within(region).getByRole('heading', { level: 2 })

    await expect(region).toBeVisible()
    await expect(
      canvas.getAllByRole('checkbox', { name: /etapa$/ }),
    ).toHaveLength(2)
    await expect(canvasElement.querySelector(triggerSelector)).toBeNull()
    await expect(
      canvasElement.querySelector('[data-slot="checklist"]')?.tagName,
    ).toBe('DIV')
    await expect(within(heading).getByText('1/2')).toBeVisible()
    await expect(
      within(heading).getByText('1 de 2 concluídos'),
    ).toBeInTheDocument()
  },
}

export const AddActionOpensAndFocusesDraft: Story = {
  tags: ['!dev', '!autodocs'],
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const heading = canvas.getByRole('heading', { level: 2 })
    const toggle = within(heading).getByRole('button')

    await userEvent.click(toggle)
    await expect(toggle).toHaveAttribute('aria-expanded', 'false')
    await waitFor(() =>
      expect(canvas.queryByRole('textbox', { name: 'Novo item' })).toBeNull(),
    )

    await userEvent.click(
      canvas.getByRole('button', { name: 'Adicionar etapas' }),
    )
    const input = await canvas.findByRole('textbox', { name: 'Novo item' })
    await waitFor(() => expect(input).toHaveFocus())
    await expect(toggle).toHaveAttribute('aria-expanded', 'true')
  },
}

export const WithoutAddActionKeepsDraftRow: Story = {
  tags: ['!dev', '!autodocs'],
  args: {
    newItemTitle: 'Nova etapa',
    onCreate: fn(),
    showAddAction: false,
  },
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement)

    await expect(
      canvas.queryByRole('button', { name: 'Adicionar etapas' }),
    ).toBeNull()
    await expect(
      canvasElement.querySelector('[data-slot="record-group-actions"] button'),
    ).toBeNull()

    await submitDraft(canvasElement)
    await expect(args.onCreate).toHaveBeenCalledOnce()
    await expect(args.onCreate).toHaveBeenLastCalledWith('Nova etapa', false)
  },
}

const statusFilters = [
  {
    allLabel: 'Todas',
    id: 'status',
    label: 'Status',
    options: [
      { label: 'Abertas', value: 'open' },
      { label: 'Concluídas', value: 'done' },
    ],
  },
]

export const FilterSitsBesideAdd: Story = {
  tags: ['!dev', '!autodocs'],
  args: {
    filter: {
      filterLabel: 'Filtros',
      filters: statusFilters,
      filterValues: {},
      label: 'Filtrar etapas',
      onFilterValuesChange: fn(),
    },
  },
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement)
    const filter = canvas.getByRole('button', { name: 'Filtrar etapas' })
    const add = canvas.getByRole('button', { name: 'Adicionar etapas' })

    await expect(filter.nextElementSibling).toBe(add)
    await expect(
      filter.closest('[data-slot="record-group-actions"]'),
    ).not.toBeNull()

    await userEvent.click(filter)
    const menu = await screen.findByRole('menu')
    await waitFor(() => expect(menu).toBeVisible())
    await userEvent.click(
      within(menu).getByRole('menuitem', { name: 'Status' }),
    )
    await userEvent.click(
      await screen.findByRole('menuitemcheckbox', { name: 'Concluídas' }),
    )
    await expect(args.filter?.onFilterValuesChange).toHaveBeenLastCalledWith({
      status: ['done'],
    })
    await userEvent.keyboard('{Escape}{Escape}')
    await waitFor(() => expect(screen.queryByRole('menu')).toBeNull())
  },
}

export const NarrowingFilterKeepsTheGroup: Story = {
  tags: ['!dev', '!autodocs'],
  args: {
    emptyState: 'add-button',
    filter: {
      filterLabel: 'Filtros',
      filters: statusFilters,
      filterValues: { status: ['open'] },
      label: 'Filtrar etapas',
      onFilterValuesChange: ignore,
    },
    items: [],
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)

    await expect(canvas.getByRole('region', { name: 'Etapas' })).toBeVisible()
    await expect(
      canvas.getByRole('button', { name: 'Filtrar etapas (1)' }),
    ).toBeVisible()
    await expect(
      canvasElement.querySelector('[data-slot="checklist-trigger"]'),
    ).toBeNull()
  },
}

export const ReadOnlyAddButtonIsDisabled: Story = {
  tags: ['!dev', '!autodocs'],
  args: { emptyState: 'add-button', items: [], readOnly: true },
  play: async ({ canvasElement }) => {
    const trigger = within(canvasElement).getByRole('button', {
      name: 'Adicionar etapas',
    })

    await expect(trigger).toBeDisabled()
    await expect(trigger).toHaveAttribute('data-slot', 'checklist-trigger')
  },
}
