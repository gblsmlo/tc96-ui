import type { Meta, StoryObj } from '@storybook/react-vite'
import { Checklist, type ChecklistItem } from '@tc96/patterns'
import { useState } from 'react'
import {
  expect,
  fn,
  mocked,
  screen,
  userEvent,
  waitFor,
  within,
} from 'storybook/test'
import { ChecklistCanvas } from './checklist-canvas.tsx'
import {
  type ChecklistControls,
  checklistControlArgs,
} from './checklist-controls.ts'
import {
  authorOptions,
  behaviorItems,
  dealTasks,
  dueDateFromToday,
  subtaskItems,
} from './checklist-data.ts'
import {
  ComposedChecklist,
  StatefulChecklist,
  useStatusFilter,
} from './checklist-layouts.tsx'

const ignore = () => undefined

const meta = {
  args: {
    ariaLabel: 'Checklist',
    items: behaviorItems,
    newItemTitle: '',
    onCreate: ignore,
    onItemCompletionChange: ignore,
    onItemMove: ignore,
    onItemRename: ignore,
    onNewItemTitleChange: ignore,
    title: 'Etapas',
  },
  component: Checklist,
  decorators: [ChecklistCanvas],
  title: 'Patterns/Checklist',
} satisfies Meta<typeof Checklist>

export default meta

type Story = StoryObj<typeof meta>

const composed =
  (extra: Partial<ChecklistControls> = {}): Story['render'] =>
  (args) => (
    <ComposedChecklist
      {...checklistControlArgs}
      {...extra}
      addLabel={args.addLabel ?? checklistControlArgs.addLabel}
      creating={args.creating ?? false}
      density={args.density ?? checklistControlArgs.density}
      readOnly={args.readOnly ?? false}
      title={typeof args.title === 'string' ? args.title : ''}
      variant={args.variant ?? checklistControlArgs.variant}
    />
  )

const daysFromToday = (dayOffset: number) => {
  const now = new Date()
  return new Date(
    Date.UTC(
      now.getUTCFullYear(),
      now.getUTCMonth(),
      now.getUTCDate() + dayOffset,
      12,
    ),
  ).toISOString()
}

const defaultAuthors = [
  { fallback: 'GM', label: 'Gabriel Melo', value: 'gabriel' },
  { fallback: 'AS', label: 'Ana Souza', value: 'ana' },
]

const defaultItems: ChecklistItem[] = [
  {
    authorId: 'gabriel',
    completed: false,
    dueDate: daysFromToday(-1),
    id: 'first',
    title: 'Primeira etapa',
  },
  {
    authorId: 'ana',
    completed: true,
    dueDate: daysFromToday(0),
    id: 'second',
    title: 'Segunda etapa',
  },
  {
    authorId: 'ana',
    completed: false,
    dueDate: daysFromToday(1),
    id: 'third',
    title: 'Terceira etapa',
  },
]

export const Default: Story = {
  render: function Default() {
    const [items, setItems] = useState(defaultItems)
    const [newItemTitle, setNewItemTitle] = useState('')
    const update = (id: string, change: Partial<ChecklistItem>) =>
      setItems((current) =>
        current.map((item) => (item.id === id ? { ...item, ...change } : item)),
      )

    return (
      <Checklist
        addLabel={'Adicionar etapas'}
        ariaLabel="Etapas"
        authorOptions={defaultAuthors}
        creating={false}
        density={'md'}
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
        variant={'complete'}
      />
    )
  },
}

export const Card: Story = {
  args: { variant: 'card' },
  render: composed(),
}

export const Plain: Story = {
  args: { variant: 'plain' },
  render: composed(),
}

export const OnlyTrigger: Story = {
  args: {
    addLabel: 'Adicionar subtarefas',
    title: 'Subtarefas',
    variant: 'trigger',
  },
  render: composed({ empty: true }),
}

export const DensitySm: Story = {
  args: { density: 'sm', variant: 'complete' },
  name: 'Density sm',
  render: composed(),
}

export const ReadOnly: Story = {
  args: { readOnly: true, variant: 'complete' },
  render: composed(),
}

export const Empty: Story = {
  args: { variant: 'complete' },
  render: composed({ empty: true }),
}

export const WithoutTitle: Story = {
  args: { title: null, variant: 'card' },
  render: composed(),
}

export const WithoutMetadata: Story = {
  args: { variant: 'complete' },
  render: composed({ author: false, dueDate: false }),
}

export const WithFeedback: Story = {
  args: { variant: 'complete' },
  render: composed({
    feedback: 'Não foi possível salvar a última alteração.',
  }),
}

export const TitlesAsButtons: Story = {
  args: { variant: 'complete' },
  render: composed({ openable: true }),
}

const DealTasksChecklist = ({ readOnly = false }: { readOnly?: boolean }) => {
  const status = useStatusFilter('Filtrar tasks')

  return (
    <StatefulChecklist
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
      variant="complete"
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
    <StatefulChecklist
      addLabel="Adicionar subtarefas"
      ariaLabel="Subtarefas"
      authorOptions={authorOptions}
      filter={status.filter}
      initialItems={subtaskItems}
      title="Subtarefas"
      variant="complete"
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

const disabledState = 'data-disabled'

const submitDraft = async (canvasElement: HTMLElement) => {
  within(canvasElement).getByRole('textbox', { name: 'Novo item' }).focus()
  await userEvent.keyboard('{Enter}')
}

export const DelegatesChangesToConsumer: Story = {
  tags: ['!dev', '!autodocs'],
  args: {
    newItemTitle: 'Nova etapa',
    onCreate: fn(),
    onItemCompletionChange: fn(),
    onItemDelete: fn(),
    onItemMove: fn(),
    onItemRename: fn(),
  },
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement)
    const checkbox = canvas.getByRole('checkbox', { name: 'Primeira etapa' })

    await userEvent.click(checkbox)
    const title = canvas.getByRole('textbox', {
      name: 'Título: Primeira etapa',
    })
    await userEvent.clear(title)
    await userEvent.type(title, 'Etapa revisada')
    await userEvent.click(canvasElement.ownerDocument.body)
    const handle = canvas.getByLabelText('Reordenar Primeira etapa')
    handle.focus()
    await userEvent.keyboard('{Alt>}{ArrowDown}{/Alt}')
    await userEvent.click(
      canvas.getByRole('button', { name: 'Excluir Primeira etapa' }),
    )
    await submitDraft(canvasElement)

    await expect(args.onItemCompletionChange).toHaveBeenCalledOnce()
    await expect(args.onItemCompletionChange).toHaveBeenLastCalledWith(
      'first',
      true,
    )
    await expect(args.onItemRename).toHaveBeenCalledOnce()
    await expect(args.onItemRename).toHaveBeenLastCalledWith(
      'first',
      'Etapa revisada',
    )
    await expect(args.onItemMove).toHaveBeenCalledOnce()
    await expect(args.onItemMove).toHaveBeenLastCalledWith('first', 1)
    await expect(args.onItemDelete).toHaveBeenCalledOnce()
    await expect(args.onItemDelete).toHaveBeenLastCalledWith('first')
    await expect(args.onCreate).toHaveBeenCalledOnce()
    await expect(args.onCreate).toHaveBeenLastCalledWith('Nova etapa', false)
    const callOrder = [
      args.onItemCompletionChange,
      args.onItemRename,
      args.onItemMove,
      args.onItemDelete,
      args.onCreate,
    ].map((spy) => (spy ? mocked(spy).mock.invocationCallOrder[0] : 0) ?? 0)
    await expect(callOrder).toEqual([...callOrder].sort((a, b) => a - b))

    await expect(checkbox).not.toBeChecked()
    await expect(
      canvas
        .getAllByRole('checkbox', { name: /etapa$/ })
        .map((box) => box.getAttribute('aria-label')),
    ).toEqual(['Primeira etapa', 'Segunda etapa'])
  },
}

export const HeaderCountsCompleted: Story = {
  tags: ['!dev', '!autodocs'],
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const progressbar = canvas.getByRole('progressbar', {
      name: '1 de 2 concluídos',
    })

    await expect(within(progressbar).getByText('1/2')).toBeVisible()
    await expect(canvas.queryByText('1 de 2 concluídos')).toBeNull()
    await expect(progressbar).toHaveAttribute('aria-valuenow', '1')
    await expect(progressbar).toHaveAttribute('aria-valuemax', '2')
  },
}

export const ReadOnlyWithoutEditingControls: Story = {
  tags: ['!dev', '!autodocs'],
  args: { onItemDelete: ignore, readOnly: true, title: null },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const checkboxes = canvas.getAllByRole('checkbox')

    await expect(checkboxes).toHaveLength(2)
    for (const checkbox of checkboxes) {
      await expect(checkbox).toHaveAttribute(disabledState)
    }
    await expect(canvas.queryByRole('textbox')).toBeNull()
    await expect(canvas.queryByRole('button')).toBeNull()
    await expect(
      canvasElement.querySelector('[data-slot="checklist-delete"]'),
    ).toBeNull()
  },
}

export const OpensItemSeparatelyFromCompletion: Story = {
  tags: ['!dev', '!autodocs'],
  args: {
    onItemClick: fn(),
    onItemCompletionChange: fn(),
    onItemRename: fn(),
    title: undefined,
  },
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement)

    await userEvent.click(
      canvas.getByRole('button', { name: 'Abrir Primeira etapa' }),
    )
    await expect(args.onItemClick).toHaveBeenCalledOnce()
    await expect(args.onItemClick).toHaveBeenLastCalledWith(behaviorItems[0])
    await expect(args.onItemCompletionChange).not.toHaveBeenCalled()

    await userEvent.click(
      canvas.getByRole('checkbox', { name: 'Primeira etapa' }),
    )
    await expect(args.onItemCompletionChange).toHaveBeenCalledOnce()
    await expect(args.onItemCompletionChange).toHaveBeenLastCalledWith(
      'first',
      true,
    )
    await expect(args.onItemClick).toHaveBeenCalledOnce()
    await expect(args.onItemRename).not.toHaveBeenCalled()
    await expect(canvas.queryByRole('textbox', { name: /^Título/ })).toBeNull()
    await expect(canvas.queryByRole('button', { name: /Ações de/ })).toBeNull()
  },
}

export const IgnoresEmptyRename: Story = {
  tags: ['!dev', '!autodocs'],
  args: { onItemRename: fn() },
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement)
    const title = canvas.getByRole('textbox', {
      name: 'Título: Primeira etapa',
    })

    await userEvent.clear(title)
    await userEvent.type(title, '   ')
    await userEvent.click(canvasElement.ownerDocument.body)

    await expect(args.onItemRename).not.toHaveBeenCalled()
    await expect(title).toHaveValue('Primeira etapa')
  },
}

export const DelegatesAuthorChange: Story = {
  tags: ['!dev', '!autodocs'],
  args: {
    authorOptions,
    items: [{ ...behaviorItems[0], authorId: 'gabriel' }],
    onItemAuthorChange: fn(),
    title: undefined,
  },
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement)

    await userEvent.click(
      canvas.getByRole('combobox', { name: 'Author: Gabriel Melo' }),
    )
    await userEvent.click(
      await screen.findByRole('option', { name: 'Ana Souza' }),
    )
    await expect(args.onItemAuthorChange).toHaveBeenCalledOnce()
    await expect(args.onItemAuthorChange).toHaveBeenLastCalledWith(
      'first',
      'ana',
    )
    await waitFor(() => expect(screen.queryByRole('listbox')).toBeNull())
  },
}

export const DelegatesDueDateChange: Story = {
  tags: ['!dev', '!autodocs'],
  args: {
    items: [{ ...behaviorItems[0], dueDate: '2026-10-01T12:00:00.000Z' }],
    onItemDueDateChange: fn(),
    title: undefined,
  },
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement)

    await userEvent.click(canvas.getByRole('button', { name: /^Due date:/ }))
    await userEvent.click(
      await screen.findByRole('button', { name: 'Limpar data' }),
    )
    await expect(args.onItemDueDateChange).toHaveBeenCalledOnce()
    await expect(args.onItemDueDateChange).toHaveBeenLastCalledWith(
      'first',
      null,
    )
    await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull())
  },
}

export const MetadataFollowsThreeStates: Story = {
  tags: ['!dev', '!autodocs'],
  args: {
    authorOptions,
    items: [
      { completed: false, id: 'bare', title: 'Sem metadados' },
      {
        authorId: null,
        completed: false,
        dueDate: null,
        id: 'empty',
        title: 'Metadados vazios',
      },
    ],
    readOnly: true,
    title: undefined,
  },
  play: async ({ canvasElement }) => {
    const rows = canvasElement.querySelectorAll('[data-slot="checklist-row"]')
    const [bare, empty] = Array.from(rows) as HTMLElement[]

    await expect(rows).toHaveLength(2)
    await expect(bare?.querySelector('[data-slot="checklist-actions"]')).toBe(
      null,
    )
    await expect(
      within(empty as HTMLElement).getByText('No due date'),
    ).toBeVisible()
    await expect(
      within(empty as HTMLElement).getByRole('img', { name: /^Author:/ }),
    ).toBeVisible()
  },
}

export const DueDatesMarkStatusAndNearDays: Story = {
  tags: ['!dev', '!autodocs'],
  args: { readOnly: true, title: undefined },
  render: (args) => (
    <Checklist
      {...args}
      items={[
        { ...behaviorItems[0], dueDate: dueDateFromToday(-3), id: 'late' },
        { ...behaviorItems[0], dueDate: dueDateFromToday(-1), id: 'yesterday' },
        { ...behaviorItems[0], dueDate: dueDateFromToday(0), id: 'today' },
        { ...behaviorItems[0], dueDate: dueDateFromToday(3), id: 'soon' },
        { ...behaviorItems[0], dueDate: null, id: 'none' },
      ]}
      timeZone="UTC"
    />
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const statuses = Array.from(
      canvasElement.querySelectorAll('[data-slot="checklist-actions"]'),
      (actions) => actions.getAttribute('data-due'),
    )

    await expect(statuses).toEqual([
      'overdue',
      'overdue',
      'today',
      'upcoming',
      'upcoming',
    ])
    await expect(canvas.getByText('Today')).toBeVisible()
    await expect(canvas.getByText('Yesterday')).toBeVisible()
  },
}

export const SingleItemCannotMove: Story = {
  tags: ['!dev', '!autodocs'],
  args: { items: [behaviorItems[0]] },
  play: async ({ canvasElement }) => {
    await expect(
      within(canvasElement).getByLabelText('Reordenar Primeira etapa'),
    ).toBeDisabled()
  },
}

export const ReportsDraftText: Story = {
  tags: ['!dev', '!autodocs'],
  args: { onNewItemTitleChange: fn() },
  play: async ({ args, canvasElement }) => {
    const input = within(canvasElement).getByRole('textbox', {
      name: 'Novo item',
    })

    await userEvent.type(input, 'Ab')

    await expect(args.onNewItemTitleChange).toHaveBeenCalledTimes(2)
    await expect(args.onNewItemTitleChange).toHaveBeenNthCalledWith(1, 'A')
    await expect(args.onNewItemTitleChange).toHaveBeenNthCalledWith(2, 'b')
    await expect(input).toHaveValue('')
  },
}

export const DraftCheckboxCreatesCompleted: Story = {
  tags: ['!dev', '!autodocs'],
  args: { newItemTitle: '  Nova etapa  ', onCreate: fn() },
  play: async ({ args, canvasElement }) => {
    await userEvent.click(
      within(canvasElement).getByRole('checkbox', {
        name: 'Concluir novo item',
      }),
    )

    await expect(args.onCreate).toHaveBeenCalledOnce()
    await expect(args.onCreate).toHaveBeenLastCalledWith('Nova etapa', true)
  },
}

export const IgnoresBlankDraft: Story = {
  tags: ['!dev', '!autodocs'],
  args: { newItemTitle: '   ', onCreate: fn() },
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement)

    await submitDraft(canvasElement)

    await expect(args.onCreate).not.toHaveBeenCalled()
    await expect(
      canvas.getByRole('checkbox', { name: 'Concluir novo item' }),
    ).toHaveAttribute(disabledState)
  },
}

export const CreatingDisablesDraft: Story = {
  tags: ['!dev', '!autodocs'],
  args: { creating: true, newItemTitle: 'Nova etapa', onCreate: fn() },
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement)
    const input = canvas.getByRole('textbox', { name: 'Novo item' })

    await expect(input).toBeDisabled()
    await expect(
      canvas.getByRole('checkbox', { name: 'Concluir novo item' }),
    ).toHaveAttribute(disabledState)
    await submitDraft(canvasElement)
    await expect(args.onCreate).not.toHaveBeenCalled()
  },
}

export const EmptyListHasNoDraftCheckbox: Story = {
  tags: ['!dev', '!autodocs'],
  args: { items: [], newItemTitle: 'Nova etapa', onCreate: fn() },
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement)

    await expect(canvas.queryByRole('checkbox')).toBeNull()
    await expect(canvas.getByText('Etapas')).toBeVisible()
    await expect(canvas.queryByText(/concluído/)).toBeNull()
    await userEvent.click(canvas.getByRole('textbox', { name: 'Novo item' }))
    await userEvent.keyboard('{Enter}')
    await expect(args.onCreate).toHaveBeenCalledOnce()
    await expect(args.onCreate).toHaveBeenLastCalledWith('Nova etapa', false)
  },
}

const focusedElement = (canvasElement: HTMLElement) =>
  canvasElement.ownerDocument.activeElement

const tabSkippingDragHandle = async (canvasElement: HTMLElement) => {
  await userEvent.tab()
  if (
    focusedElement(canvasElement)?.getAttribute('data-slot') ===
    'checklist-drag-handle'
  ) {
    await userEvent.tab()
  }
}

export const KeyboardReachesRowControls: Story = {
  tags: ['!dev', '!autodocs'],
  args: { onItemDelete: ignore },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const expected = [
      canvas.getByRole('checkbox', { name: 'Primeira etapa' }),
      canvas.getByRole('textbox', { name: 'Título: Primeira etapa' }),
      canvas.getByRole('button', { name: 'Excluir Primeira etapa' }),
      canvas.getByRole('checkbox', { name: 'Segunda etapa' }),
      canvas.getByRole('textbox', { name: 'Título: Segunda etapa' }),
      canvas.getByRole('button', { name: 'Excluir Segunda etapa' }),
      canvas.getByRole('textbox', { name: 'Novo item' }),
    ]

    ;(focusedElement(canvasElement) as HTMLElement | null)?.blur()
    for (const element of expected) {
      await tabSkippingDragHandle(canvasElement)
      await expect(element).toHaveFocus()
    }
  },
}

export const PlainHandleMovesByKeyboard: Story = {
  tags: ['!dev', '!autodocs'],
  args: { onItemMove: fn(), variant: 'plain' },
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement)
    const handle = canvas.getByRole('button', {
      name: 'Reordenar Primeira etapa',
    })

    ;(focusedElement(canvasElement) as HTMLElement | null)?.blur()
    await userEvent.tab()
    await expect(handle).toHaveFocus()
    await userEvent.keyboard('{Alt>}{ArrowDown}{/Alt}')

    await expect(args.onItemMove).toHaveBeenCalledOnce()
    await expect(args.onItemMove).toHaveBeenLastCalledWith('first', 1)

    await userEvent.tab()
    await waitFor(() => expect(screen.queryByRole('tooltip')).toBeNull())
  },
}

export const CardHandleMovesByKeyboard: Story = {
  tags: ['!dev', '!autodocs'],
  args: { onItemMove: fn(), variant: 'card' },
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement)
    const handle = canvas.getByRole('button', {
      name: 'Reordenar Primeira etapa',
    })

    ;(focusedElement(canvasElement) as HTMLElement | null)?.blur()
    await userEvent.tab()
    await expect(handle).toHaveFocus()
    await userEvent.keyboard('{Alt>}{ArrowDown}{/Alt}')

    await expect(args.onItemMove).toHaveBeenCalledOnce()
    await expect(args.onItemMove).toHaveBeenLastCalledWith('first', 1)

    await userEvent.tab()
    await waitFor(() => expect(screen.queryByRole('tooltip')).toBeNull())
  },
}

export const CardFramesListWithHandleOutsideRow: Story = {
  tags: ['!dev', '!autodocs'],
  args: { title: undefined },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const section = canvas.getByRole('region', { name: 'Checklist' })
    const list = section.querySelector('[data-slot="checklist-items"]')
    const card = list?.parentElement
    const handle = canvas.getByLabelText('Reordenar Primeira etapa')

    await expect(section).toHaveAttribute('data-variant', 'card')
    await expect(section.className).toContain('pt-2 pb-4')
    await expect(list?.tagName).toBe('OL')
    const listStyle = getComputedStyle(list as Element)
    await expect(listStyle.borderTopWidth).toBe('0px')
    await expect(listStyle.borderTopLeftRadius).toBe('0px')
    await expect(listStyle.backgroundColor).toBe('rgba(0, 0, 0, 0)')
    await expect(card).toHaveAttribute('data-slot', 'card')
    await expect(card?.className).toContain('border')
    await expect(card?.className).not.toContain('overflow-hidden')
    await expect(section.querySelectorAll('[data-slot="card"]')).toHaveLength(1)
    const firstRow = section.querySelector('[data-slot="checklist-item"]')
    await expect(firstRow?.className).not.toContain('hover-offset')
    await expect(firstRow?.className).toContain(
      'first:rounded-t-[calc(var(--card-surface-radius,var(--radius-2xl))-1px)]',
    )
    await expect(firstRow?.className).toContain(
      'last:rounded-b-[calc(var(--card-surface-radius,var(--radius-2xl))-1px)]',
    )
    await expect(handle.closest('[data-slot="checklist-row"]')).toBeNull()
    await expect(handle.getBoundingClientRect().right).toBeLessThan(
      (card as HTMLElement).getBoundingClientRect().left,
    )
  },
}

export const PlainPutsHandleOutsideRowStart: Story = {
  tags: ['!dev', '!autodocs'],
  args: { onItemDelete: ignore, title: undefined, variant: 'plain' },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const section = canvas.getByRole('region', { name: 'Checklist' })
    const list = section.querySelector('[data-slot="checklist-items"]')
    const row = canvas
      .getByRole('checkbox', { name: 'Primeira etapa' })
      .closest('[data-slot="checklist-row"]') as HTMLElement
    const handle = canvas.getByRole('button', {
      name: 'Reordenar Primeira etapa',
    })
    const item = row.closest('[data-slot="checklist-item"]') as HTMLElement

    await expect(section).toHaveAttribute('data-variant', 'plain')
    await expect(section.className).not.toContain('pt-2')
    await expect(list?.className).not.toContain('border')
    await expect(section.querySelector('[data-slot="card"]')).toBeNull()
    await expect(item.className).toContain('rounded-md')
    await expect(item.className).toContain(
      '-mx-[var(--record-group-hover-offset,0px)]',
    )
    await expect(row.className).toContain(
      'h-[var(--record-group-row-height,calc(var(--spacing)*9))] px-2',
    )
    await expect(row.contains(handle)).toBe(false)
    await expect(item.firstElementChild).toBe(handle)
    await expect(handle.getBoundingClientRect().right).toBeLessThan(
      row.getBoundingClientRect().left,
    )
    await expect(handle.className.split(' ')).not.toContain('invisible')
  },
}

const triggerSelector = '[data-slot="checklist-trigger"]'

export const TriggerShowsOnlyTheAddButton: Story = {
  tags: ['!dev', '!autodocs'],
  args: { items: [], variant: 'trigger' },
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

export const TriggerWithItemsRendersTheGroup: Story = {
  tags: ['!dev', '!autodocs'],
  args: { variant: 'trigger' },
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

export const CompleteAddActionOpensAndFocusesDraft: Story = {
  tags: ['!dev', '!autodocs'],
  args: { variant: 'complete' },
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

export const CompleteWithoutAddActionKeepsDraftRow: Story = {
  tags: ['!dev', '!autodocs'],
  args: {
    newItemTitle: 'Nova etapa',
    onCreate: fn(),
    showAddAction: false,
    variant: 'complete',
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

export const CompleteFilterSitsBesideAdd: Story = {
  tags: ['!dev', '!autodocs'],
  args: {
    filter: {
      filterLabel: 'Filtros',
      filters: statusFilters,
      filterValues: {},
      label: 'Filtrar etapas',
      onFilterValuesChange: fn(),
    },
    variant: 'complete',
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

export const TriggerStaysGroupedWhileFilterNarrows: Story = {
  tags: ['!dev', '!autodocs'],
  args: {
    filter: {
      filterLabel: 'Filtros',
      filters: statusFilters,
      filterValues: { status: ['open'] },
      label: 'Filtrar etapas',
      onFilterValuesChange: ignore,
    },
    items: [],
    variant: 'trigger',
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

export const ReadOnlyTriggerIsDisabled: Story = {
  tags: ['!dev', '!autodocs'],
  args: { items: [], readOnly: true, variant: 'trigger' },
  play: async ({ canvasElement }) => {
    const trigger = within(canvasElement).getByRole('button', {
      name: 'Adicionar etapas',
    })

    await expect(trigger).toBeDisabled()
    await expect(trigger).toHaveAttribute('data-slot', 'checklist-trigger')
  },
}
