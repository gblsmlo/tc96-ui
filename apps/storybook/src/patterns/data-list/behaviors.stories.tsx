import { DataList, type DataListColumnSizing } from '@tc96/patterns'
import { expect, fn, userEvent, waitFor, within } from 'storybook/test'
import preview from '../../../.storybook/preview'
import { metaComponent } from '../../test-utils/meta-component'
import { initialTasks, type Task } from '../collection/fixtures/tasks'
import { DataListCanvas, tasksWithoutInProgress } from './data-list-fixtures'
import {
  DocumentRow,
  groupedListArgs,
  type ListControls,
  dataListArgs,
  PlaygroundList,
  SortableHeaderList,
  SubTaskList,
  TasksList,
} from './data-list-harness'

interface ListStoryArgs extends ListControls {
  onRecordAdd: (groupId: string) => void
  onCollapsedGroupIdsChange: (groupIds: readonly string[]) => void
  onColumnSizingChange: (columnSizing: DataListColumnSizing) => void
  onExpandedIdsChange: (ids: readonly string[]) => void
  onMenu: () => void
  onOpen: () => void
  onOpenTask: (task: Task) => void
  onSort: (column: string, direction: 'asc' | 'desc') => void
}

const meta = preview.type<{ args: ListStoryArgs }>().meta({
  args: {
    ...dataListArgs,
    onRecordAdd: fn(),
    onCollapsedGroupIdsChange: fn(),
    onColumnSizingChange: fn(),
    onExpandedIdsChange: fn(),
    onMenu: fn(),
    onOpen: fn(),
    onOpenTask: fn(),
    onSort: fn(),
  },
  component: metaComponent<ListStoryArgs>(DataList),
  decorators: [DataListCanvas],
  tags: ['!autodocs'],
  title: 'Patterns/DataList/Behaviors',
})

const required = <T,>(node: T | null | undefined, name: string): T => {
  if (!node) throw new Error(`The story did not render ${name}.`)
  return node
}

const tooltipText = (canvasElement: HTMLElement) =>
  canvasElement.ownerDocument.querySelector('[data-slot="tooltip-popup"]')
    ?.textContent

const dateSurface = (canvasElement: HTMLElement) =>
  required(
    within(canvasElement)
      .getByText('há 4 dias')
      .closest<HTMLElement>('[data-slot="property-surface"]'),
    'the date surface',
  )

const contractTrigger = (canvasElement: HTMLElement) =>
  within(canvasElement).getByRole('button', {
    name: 'Contrato de prestação de serviços',
  })

const rowOf = (element: HTMLElement) =>
  required(
    element.closest<HTMLElement>('[data-slot="data-list-row"]'),
    'the row of the checkbox',
  )

export const AddActionReportsTheGroup = meta.story({
  render: ({ onRecordAdd }) => (
    <TasksList grouping="status" onRecordAdd={onRecordAdd} />
  ),
  play: async ({ args, canvasElement }) => {
    await userEvent.click(
      within(canvasElement).getByRole('button', {
        name: 'Adicionar item a A fazer',
      }),
    )

    await expect(args.onRecordAdd).toHaveBeenCalledOnce()
    await expect(args.onRecordAdd).toHaveBeenLastCalledWith('status:todo')
  },
})

export const UntouchedGroupReopensWithItems = meta.story({
  render: () => (
    <TasksList
      collapseEmptyGroups
      grouping="status"
      startingTasks={tasksWithoutInProgress}
    />
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const body = within(canvasElement.ownerDocument.body)
    const [status] = within(
      canvas.getByRole('region', { name: 'A fazer' }),
    ).getAllByRole('combobox', { name: /^Status/ })

    await userEvent.click(required(status, 'a task in A fazer'))
    await userEvent.click(
      await body.findByRole('option', { name: 'Em andamento' }),
    )

    await expect(
      await canvas.findByRole('button', { name: 'Recolher Em andamento' }),
    ).toBeVisible()
    await waitFor(() => expect(body.queryByRole('listbox')).toBeNull())
  },
})

export const ReportsTheCollapsedGroups = meta.story({
  render: ({ onCollapsedGroupIdsChange }) => (
    <TasksList
      collapseEmptyGroups
      grouping="status"
      onCollapsedGroupIdsChange={onCollapsedGroupIdsChange}
      startingTasks={tasksWithoutInProgress}
    />
  ),
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement)

    await userEvent.click(
      canvas.getByRole('button', { name: 'Recolher A fazer' }),
    )
    await expect(args.onCollapsedGroupIdsChange).toHaveBeenCalledOnce()
    await expect(args.onCollapsedGroupIdsChange).toHaveBeenLastCalledWith([
      'status:todo',
      'status:in-progress',
    ])

    await userEvent.click(
      await canvas.findByRole('button', { name: 'Expandir Em andamento' }),
    )
    await expect(args.onCollapsedGroupIdsChange).toHaveBeenCalledTimes(2)
    await expect(args.onCollapsedGroupIdsChange).toHaveBeenLastCalledWith([
      'status:todo',
    ])
  },
})

export const SubRowsExpandAndCollapse = meta.story({
  render: ({ onExpandedIdsChange }) => (
    <SubTaskList onExpandedIdsChange={onExpandedIdsChange} />
  ),
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.queryByText('Revisar textos')).toBeNull()
    await expect(
      canvas.queryByRole('button', { name: 'Expandir Fechar o orçamento' }),
    ).toBeNull()

    const toggle = canvas.getByRole('button', {
      name: 'Expandir Lançar o site',
    })
    await expect(toggle).toHaveAttribute('aria-expanded', 'false')
    await userEvent.click(toggle)
    await expect(args.onExpandedIdsChange).toHaveBeenLastCalledWith(['t1'])
    await expect(
      canvas.getByRole('button', { name: 'Recolher Lançar o site' }),
    ).toHaveAttribute('aria-expanded', 'true')
    const subRow = (await canvas.findByText('Revisar textos')).closest(
      '[data-slot="data-list-row"]',
    )
    await expect(subRow).toHaveAttribute('data-depth', '1')

    await userEvent.click(
      canvas.getByRole('button', { name: 'Recolher Lançar o site' }),
    )
    await expect(args.onExpandedIdsChange).toHaveBeenLastCalledWith([])
    await waitFor(() => expect(canvas.queryByText('Revisar textos')).toBeNull())
  },
})

export const GroupCollapsesAndExpands = meta.story({
  render: () => <TasksList grouping="status" />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const todo = canvas.getByRole('region', { name: 'A fazer' })

    await expect(within(todo).getAllByRole('article').length).toBeGreaterThan(0)
    await userEvent.click(
      canvas.getByRole('button', { name: 'Recolher A fazer' }),
    )
    await canvas.findByRole('button', { name: 'Expandir A fazer' })
    await waitFor(() =>
      expect(within(todo).queryAllByRole('article')).toHaveLength(0),
    )

    await userEvent.click(
      canvas.getByRole('button', { name: 'Expandir A fazer' }),
    )
    await canvas.findByRole('button', { name: 'Recolher A fazer' })
    await waitFor(() =>
      expect(within(todo).getAllByRole('article').length).toBeGreaterThan(0),
    )
  },
})

export const GroupToggleTakesTheConsumerLabel = meta.story({
  render: () => (
    <TasksList
      getGroupToggleLabel={(group, collapsed) =>
        collapsed ? `Mostrar ${group}` : `Ocultar ${group}`
      }
      grouping="status"
    />
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)

    await expect(
      canvas.queryAllByRole('button', { name: /^(Expandir|Recolher) / }),
    ).toHaveLength(0)
    await userEvent.click(
      canvas.getByRole('button', { name: 'Ocultar A fazer' }),
    )
    await expect(
      await canvas.findByRole('button', { name: 'Mostrar A fazer' }),
    ).toHaveAttribute('aria-expanded', 'false')
  },
})

export const PlainFieldAreaOpensTheRow = meta.story({
  render: ({ onOpenTask }) => (
    <TasksList grouping="status" onOpen={onOpenTask} />
  ),
  play: async ({ args, canvasElement }) => {
    const field = required(
      canvasElement.querySelector('[data-slot="data-list-row-field"]'),
      'a row field',
    )
    const [first, second] = [...field.querySelectorAll('button')]
    const left = required(
      first,
      'the first field control',
    ).getBoundingClientRect()
    const right = required(
      second,
      'the second field control',
    ).getBoundingClientRect()
    const gap = required(
      canvasElement.ownerDocument.elementFromPoint(
        (left.right + right.left) / 2,
        left.top + left.height / 2,
      ),
      'an element between the fields',
    )

    await userEvent.click(gap)
    await expect(args.onOpenTask).toHaveBeenCalledOnce()
    const title = field
      .closest('[data-slot="data-list-row"]')
      ?.querySelector('[data-slot="data-list-row-title"]')?.textContent
    await expect(args.onOpenTask).toHaveBeenLastCalledWith(
      expect.objectContaining({ title }),
    )
  },
})

export const FieldControlKeepsItsClick = meta.story({
  render: ({ onOpenTask }) => (
    <TasksList grouping="status" onOpen={onOpenTask} />
  ),
  play: async ({ args, canvasElement }) => {
    const body = within(canvasElement.ownerDocument.body)
    const [status] = within(canvasElement).getAllByRole('combobox', {
      name: /^Status/,
    })

    await userEvent.click(required(status, 'a status field'))
    await expect(await body.findByRole('listbox')).toBeVisible()
    await userEvent.keyboard('{Escape}')
    await waitFor(() => expect(body.queryByRole('listbox')).toBeNull())
    await expect(args.onOpenTask).not.toHaveBeenCalled()
  },
})

export const WholeRowOpens = meta.story({
  render: ({ onMenu, onOpen }) => (
    <DocumentRow onMenu={onMenu} onOpen={onOpen} />
  ),
  play: async ({ args, canvasElement }) => {
    const description = within(canvasElement).getByText('Mariana Souza')
    const { height, left, top, width } = description.getBoundingClientRect()

    await userEvent.click(
      required(
        canvasElement.ownerDocument.elementFromPoint(
          left + width / 2,
          top + height / 2,
        ),
        'an element over the description',
      ),
    )
    await expect(args.onOpen).toHaveBeenCalledOnce()
  },
})

export const TriggerOpensWithTheKeyboard = meta.story({
  render: ({ onOpenTask }) => (
    <TasksList grouping="status" onOpen={onOpenTask} />
  ),
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement)
    const firstBacklog = initialTasks.find((task) => task.status === 'backlog')
    const backlog = within(canvas.getByRole('region', { name: 'Backlog' }))

    canvas.getByRole('button', { name: 'Recolher Backlog' }).focus()
    await userEvent.tab()
    await expect(
      backlog.getByRole('button', { name: firstBacklog?.title }),
    ).toHaveFocus()
    await userEvent.keyboard('{Enter}')

    await expect(args.onOpenTask).toHaveBeenCalledOnce()
    await expect(args.onOpenTask).toHaveBeenLastCalledWith(
      expect.objectContaining({ id: firstBacklog?.id }),
    )
  },
})

export const FocusablePropertyForwardsTheClick = meta.story({
  render: ({ onMenu, onOpen }) => (
    <DocumentRow onMenu={onMenu} onOpen={onOpen} />
  ),
  play: async ({ args, canvasElement }) => {
    const date = dateSurface(canvasElement)

    await userEvent.hover(date)
    await waitFor(() => expect(tooltipText(canvasElement)).toBeTruthy())
    await userEvent.click(date)
    await expect(args.onOpen).toHaveBeenCalledOnce()

    await userEvent.unhover(date)
    date.blur()
    await waitFor(() => expect(tooltipText(canvasElement)).toBeFalsy())
  },
})

export const ActionKeepsItsClick = meta.story({
  render: ({ onMenu, onOpen }) => (
    <DocumentRow onMenu={onMenu} onOpen={onOpen} />
  ),
  play: async ({ args, canvasElement }) => {
    await userEvent.click(
      within(canvasElement).getByRole('button', { name: 'Mais ações' }),
    )

    await expect(args.onMenu).toHaveBeenCalledOnce()
    await expect(args.onOpen).not.toHaveBeenCalled()
  },
})

export const DisabledTriggerOpensNothing = meta.story({
  render: ({ onOpen }) => <DocumentRow disabled onOpen={onOpen} />,
  play: async ({ args, canvasElement }) => {
    const trigger = contractTrigger(canvasElement)

    await expect(trigger).toBeDisabled()
    await userEvent.click(trigger)
    const date = dateSurface(canvasElement)
    await userEvent.click(date)
    await expect(args.onOpen).not.toHaveBeenCalled()

    await userEvent.unhover(date)
    date.blur()
    await waitFor(() => expect(tooltipText(canvasElement)).toBeFalsy())
  },
})

export const CheckboxSelectsTheRow = meta.story({
  render: () => <PlaygroundList {...groupedListArgs} selection="checkbox" />,
  play: async ({ canvasElement }) => {
    const checkbox = within(canvasElement).getByRole('checkbox', {
      name: 'Selecionar Implementar onboarding',
    })
    const row = rowOf(checkbox)

    await expect(row).not.toHaveAttribute('data-state')
    await userEvent.click(checkbox)
    await expect(checkbox).toBeChecked()
    await expect(row).toHaveAttribute('data-state', 'selected')

    await userEvent.click(checkbox)
    await expect(checkbox).not.toBeChecked()
    await expect(row).not.toHaveAttribute('data-state')
  },
})

export const CheckboxOverIconReplacesTheIcon = meta.story({
  render: () => <PlaygroundList {...groupedListArgs} selection="icon" />,
  play: async ({ canvasElement }) => {
    const checkbox = within(canvasElement).getByRole('checkbox', {
      name: 'Selecionar Implementar onboarding',
    })
    const row = rowOf(checkbox)
    const media = row.querySelector('[data-slot="data-list-row-select-media"]')

    await waitFor(() => expect(media).toBeVisible())
    await expect(checkbox).not.toBeVisible()

    checkbox.focus()
    await waitFor(() => expect(checkbox).toBeVisible())
    await waitFor(() => expect(media).not.toBeVisible())

    await userEvent.click(checkbox)
    await userEvent.unhover(row)
    checkbox.blur()
    await expect(checkbox).toBeChecked()
    await waitFor(() => expect(checkbox).toBeVisible())
    await waitFor(() => expect(media).not.toBeVisible())
    await expect(checkbox).toBeVisible()
    await expect(media).not.toBeVisible()
  },
})

export const HeaderCellSortsAndFlipsDirection = meta.story({
  render: ({ onSort }) => <SortableHeaderList onSort={onSort} />,
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement)
    const created = canvas.getByRole('button', {
      name: 'Ordenar por Criado em, decrescente',
    })

    await userEvent.click(created)
    await expect(args.onSort).toHaveBeenLastCalledWith('created', 'asc')
    await canvas.findByRole('button', {
      name: 'Ordenar por Criado em, crescente',
    })

    await userEvent.click(
      canvas.getByRole('button', { name: 'Ordenar por Registro' }),
    )
    await expect(args.onSort).toHaveBeenLastCalledWith('title', 'asc')
    const title = required(
      canvas
        .getByRole('button', { name: 'Ordenar por Registro, crescente' })
        .closest<HTMLElement>('[data-slot="data-list-header-cell"]'),
      'the title header cell',
    )
    await expect(title).toHaveAttribute('data-sort', 'asc')
    await expect(
      canvas.getByRole('button', { name: 'Ordenar por Criado em' }),
    ).toBeInTheDocument()
  },
})

export const ResizeHandleChangesTheColumnWidth = meta.story({
  render: ({ onColumnSizingChange }) => (
    <SortableHeaderList onColumnSizingChange={onColumnSizingChange} />
  ),
  play: async ({ args, canvasElement }) => {
    const handle = within(canvasElement).getByRole('separator', {
      name: 'Redimensionar coluna Criado em',
    })
    const widthsOf = () =>
      [
        ...canvasElement.querySelectorAll<HTMLElement>(
          '[data-slot="data-list-row-field"]',
        ),
      ].map((field) => field.getBoundingClientRect().width)

    handle.focus()
    await userEvent.keyboard('{ArrowLeft}{ArrowLeft}')
    await expect(args.onColumnSizingChange).toHaveBeenLastCalledWith({
      created: 112,
    })
    await expect(new Set(widthsOf())).toEqual(new Set([112]))
    await expect(handle).toHaveAttribute('aria-valuenow', '112')

    await userEvent.dblClick(handle)
    await expect(args.onColumnSizingChange).toHaveBeenLastCalledWith({})
    await expect(new Set(widthsOf())).toEqual(new Set([96]))
  },
})
