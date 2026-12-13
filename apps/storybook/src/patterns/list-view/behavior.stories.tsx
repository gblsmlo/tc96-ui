import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  type CollectionRecords,
  ListRow,
  ListRowAction,
  ListRowBody,
  ListRowContent,
  ListRowDescription,
  ListRowField,
  ListRowFooter,
  ListRowHeader,
  ListRowLeading,
  ListRowOpenTrigger,
  ListRowSkeleton,
  ListRowTitle,
  ListRowTrailing,
  ListView,
} from '@tc96/patterns'
import { expect, fn, userEvent, waitFor, within } from 'storybook/test'
import { Slot } from '../../test-utils/anatomy-slot'
import {
  centerYOf,
  gapBetween,
  heightOf,
  startOf,
  textStartOf,
} from '../../test-utils/edges'
import { initialTasks, type Task } from '../collection/fixtures/tasks'
import { ListCanvas } from './list-view-canvas.tsx'
import { type ListControls, listControlArgs } from './list-view-controls.ts'
import { tasksWithoutInProgress } from './list-view-data.tsx'
import {
  ComposedList,
  DocumentRow,
  SortableHeaderList,
  SubTaskList,
  TasksList,
} from './list-view-layouts.tsx'
import { PlaygroundList } from './list-view-playground.tsx'

interface AnatomyRecord {
  group: string
  id: string
}

const anatomyCollection: CollectionRecords<AnatomyRecord> = {
  getKey: (record) => record.id,
  getLabel: (record) => record.id,
  groupings: [
    {
      getGroupId: (record) => record.group,
      id: 'status',
      label: 'Group',
      options: [
        { id: 'first', label: 'Group' },
        { id: 'second', label: 'Empty group' },
      ],
    },
  ],
  records: [
    { group: 'first', id: 'record-1' },
    { group: 'first', id: 'record-2' },
  ],
}

const ignore = () => undefined

interface ListStoryArgs extends ListControls {
  onRecordAdd: (groupId: string) => void
  onCollapsedGroupIdsChange: (groupIds: readonly string[]) => void
  onExpandedIdsChange: (ids: readonly string[]) => void
  onMenu: () => void
  onOpen: () => void
  onOpenTask: (task: Task) => void
  onSort: (column: string, direction: 'asc' | 'desc') => void
}

const meta = {
  args: {
    ...listControlArgs,
    emptyGroupLabel: 'Nenhuma tarefa neste grupo.',
    emptyMessage: 'Nenhuma tarefa para exibir.',
    onRecordAdd: fn(),
    onCollapsedGroupIdsChange: fn(),
    onExpandedIdsChange: fn(),
    onMenu: fn(),
    onOpen: fn(),
    onOpenTask: fn(),
    onSort: fn(),
  },
  decorators: [ListCanvas],
  render: ({
    onCollapsedGroupIdsChange,
    onExpandedIdsChange,
    onMenu,
    onOpen,
    onOpenTask,
    onRecordAdd,
    onSort,
    ...controls
  }) => <PlaygroundList {...controls} />,
  tags: ['!autodocs'],
  title: 'Patterns/ListView/Behavior',
} satisfies Meta<ListStoryArgs>

export default meta

type Story = StoryObj<ListStoryArgs>

export const Anatomy: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => (
    <ListView<AnatomyRecord>
      collection={anatomyCollection}
      emptyGroupLabel={<Slot name="emptyGroupLabel" />}
      getGroupActions={() => ({ onRecordAdd: ignore })}
      grouping="status"
      renderGroupTitle={(group) => <Slot name={group.label} />}
      renderRecord={() => (
        <ListRow interactive={false}>
          <ListRowBody>
            <ListRowTitle>
              <Slot name="renderRecord" />
            </ListRowTitle>
          </ListRowBody>
        </ListRow>
      )}
    />
  ),
  play: async ({ canvasElement }) => {
    await expect(
      canvasElement.querySelectorAll('[data-slot="list-group"]'),
    ).toHaveLength(2)
    await expect(
      canvasElement.querySelector('[data-slot="list-group-header"]'),
    ).not.toBeNull()
    await expect(
      canvasElement.querySelector('[data-slot="list-group-count"]'),
    ).not.toBeNull()
  },
}

export const RowAnatomy: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => (
    <ListRow>
      <ListRowLeading>
        <Slot name="Leading" />
      </ListRowLeading>
      <ListRowBody>
        <ListRowTitle>
          <ListRowOpenTrigger>
            <Slot name="TitleTrigger" />
          </ListRowOpenTrigger>
        </ListRowTitle>
        <ListRowDescription>
          <Slot name="Description" />
        </ListRowDescription>
      </ListRowBody>
      <ListRowTrailing>
        <ListRowField always>
          <Slot name="Field" />
        </ListRowField>
        <ListRowAction>
          <Slot name="Action" />
        </ListRowAction>
      </ListRowTrailing>
    </ListRow>
  ),
  play: async ({ canvasElement }) => {
    await expect(
      [...canvasElement.querySelectorAll('[data-slot^="list-row-"]')].map(
        (node) => node.getAttribute('data-slot'),
      ),
    ).toEqual([
      'list-row-leading',
      'list-row-body',
      'list-row-title',
      'list-row-open-trigger',
      'list-row-description',
      'list-row-trailing',
      'list-row-field',
      'list-row-action',
    ])
  },
}

export const SingleLineRowAnatomy: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => (
    <ListRow>
      <ListRowHeader>
        <ListRowTitle>
          <Slot name="Title" />
        </ListRowTitle>
        <ListRowContent>
          <Slot name="Content" />
        </ListRowContent>
      </ListRowHeader>
      <ListRowFooter>
        <Slot name="Footer" />
      </ListRowFooter>
    </ListRow>
  ),
  play: async ({ canvasElement }) => {
    await expect(
      [...canvasElement.querySelectorAll('[data-slot^="list-row-"]')].map(
        (node) => node.getAttribute('data-slot'),
      ),
    ).toEqual([
      'list-row-header',
      'list-row-title',
      'list-row-content',
      'list-row-footer',
    ])
  },
}

export const SkeletonAnatomy: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <ListRowSkeleton media="avatar" pills={2} />,
}

const listIn = (canvasElement: HTMLElement) => {
  const list = canvasElement.querySelector<HTMLElement>(
    '[data-slot="list-view"]',
  )
  if (!list) throw new Error('The story did not render the list.')
  return list
}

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

export const LoadingKeepsGroupsOpen: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <TasksList collapseEmptyGroups grouping="assignee" loading />,
  play: async ({ canvasElement }) => {
    const list = listIn(canvasElement)
    const canvas = within(list)

    await expect(list).toHaveAttribute('aria-busy', 'true')
    await expect(
      canvas.getAllByRole('status', { name: 'Carregando tarefa' }),
    ).toHaveLength(
      list.querySelectorAll('[data-slot="list-group"]').length * 10,
    )
    await expect(canvas.queryByText('Nenhuma tarefa neste grupo.')).toBeNull()
    await expect(
      canvas.queryAllByRole('button', { name: /^Expand / }),
    ).toHaveLength(0)
  },
}

export const LoadingDisablesGroupActions: Story = {
  tags: ['!dev', '!autodocs'],
  render: ({ onRecordAdd }) => (
    <TasksList grouping="status" loading onRecordAdd={onRecordAdd} />
  ),
  play: async ({ args, canvasElement }) => {
    const addButtons = within(canvasElement).getAllByRole('button', {
      name: /^Add item to/,
    })

    await expect(addButtons.length).toBeGreaterThan(0)
    for (const button of addButtons) await expect(button).toBeDisabled()
    await expect(args.onRecordAdd).not.toHaveBeenCalled()
  },
}

export const AddActionReportsTheGroup: Story = {
  tags: ['!dev', '!autodocs'],
  render: ({ onRecordAdd }) => (
    <TasksList grouping="status" onRecordAdd={onRecordAdd} />
  ),
  play: async ({ args, canvasElement }) => {
    await userEvent.click(
      within(canvasElement).getByRole('button', {
        name: 'Add item to A fazer',
      }),
    )

    await expect(args.onRecordAdd).toHaveBeenCalledOnce()
    await expect(args.onRecordAdd).toHaveBeenLastCalledWith('status:todo')
  },
}

export const EmptyGroupStartsCollapsed: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => (
    <TasksList
      collapseEmptyGroups
      grouping="status"
      startingTasks={tasksWithoutInProgress}
    />
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)

    await expect(
      canvas.getByRole('button', { name: 'Expand Em andamento' }),
    ).toBeVisible()
    await expect(
      canvas.getByRole('button', { name: 'Collapse A fazer' }),
    ).toBeVisible()
    await expect(canvas.queryByText('Nenhuma tarefa neste grupo.')).toBeNull()
  },
}

export const UntouchedGroupReopensWithItems: Story = {
  tags: ['!dev', '!autodocs'],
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
      await canvas.findByRole('button', { name: 'Collapse Em andamento' }),
    ).toBeVisible()
    await waitFor(() => expect(body.queryByRole('listbox')).toBeNull())
  },
}

export const ReportsTheCollapsedGroups: Story = {
  tags: ['!dev', '!autodocs'],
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
      canvas.getByRole('button', { name: 'Collapse A fazer' }),
    )
    await expect(args.onCollapsedGroupIdsChange).toHaveBeenCalledOnce()
    await expect(args.onCollapsedGroupIdsChange).toHaveBeenLastCalledWith([
      'status:todo',
      'status:in-progress',
    ])

    await userEvent.click(
      await canvas.findByRole('button', { name: 'Expand Em andamento' }),
    )
    await expect(args.onCollapsedGroupIdsChange).toHaveBeenCalledTimes(2)
    await expect(args.onCollapsedGroupIdsChange).toHaveBeenLastCalledWith([
      'status:todo',
    ])
  },
}

export const SubRowsExpandAndCollapse: Story = {
  tags: ['!dev', '!autodocs'],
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
      '[data-slot="list-row"]',
    )
    await expect(subRow).toHaveAttribute('data-depth', '1')

    await userEvent.click(
      canvas.getByRole('button', { name: 'Recolher Lançar o site' }),
    )
    await expect(args.onExpandedIdsChange).toHaveBeenLastCalledWith([])
    await waitFor(() => expect(canvas.queryByText('Revisar textos')).toBeNull())
  },
}

export const GroupCollapsesAndExpands: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <TasksList grouping="status" />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const todo = canvas.getByRole('region', { name: 'A fazer' })

    await expect(within(todo).getAllByRole('article').length).toBeGreaterThan(0)
    await userEvent.click(
      canvas.getByRole('button', { name: 'Collapse A fazer' }),
    )
    await canvas.findByRole('button', { name: 'Expand A fazer' })
    await waitFor(() =>
      expect(within(todo).queryAllByRole('article')).toHaveLength(0),
    )

    await userEvent.click(
      canvas.getByRole('button', { name: 'Expand A fazer' }),
    )
    await canvas.findByRole('button', { name: 'Collapse A fazer' })
    await waitFor(() =>
      expect(within(todo).getAllByRole('article').length).toBeGreaterThan(0),
    )
  },
}

export const GroupToggleTakesTheConsumerLabel: Story = {
  tags: ['!dev', '!autodocs'],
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
      canvas.queryAllByRole('button', { name: /^(Expand|Collapse) / }),
    ).toHaveLength(0)
    await userEvent.click(
      canvas.getByRole('button', { name: 'Ocultar A fazer' }),
    )
    await expect(
      await canvas.findByRole('button', { name: 'Mostrar A fazer' }),
    ).toHaveAttribute('aria-expanded', 'false')
  },
}

export const GroupCountIsRound: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <TasksList grouping="status" />,
  play: async ({ canvasElement }) => {
    const count = required(
      canvasElement.querySelector<HTMLElement>(
        '[data-slot="list-group-count"]',
      ),
      'a group count',
    )
    const box = count.getBoundingClientRect()

    await expect(box.width).toBeGreaterThan(0)
    await expect(box.width).toBe(box.height)
  },
}

export const TitleLevelFollowsGrouping: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => (
    <div className="grid gap-4">
      <ComposedList {...listControlArgs} grouped={false} />
      <ComposedList {...listControlArgs} />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const [flat, grouped] = [
      ...canvasElement.querySelectorAll<HTMLElement>('[data-slot="list-view"]'),
    ]

    await expect(
      within(required(flat, 'the flat list')).getByRole('heading', {
        level: 2,
        name: 'Item 1',
      }),
    ).toBeVisible()
    await expect(
      within(required(grouped, 'the grouped list')).getByRole('heading', {
        level: 3,
        name: 'Item 1',
      }),
    ).toBeVisible()
  },
}

export const EmptyFlatListShowsMessage: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <ComposedList {...listControlArgs} empty grouped={false} />,
  play: async ({ canvasElement }) => {
    const list = listIn(canvasElement)

    await expect(
      within(list).getByText(listControlArgs.emptyMessage),
    ).toBeVisible()
    await expect(within(list).queryAllByRole('article')).toHaveLength(0)
    await expect(list.querySelector('[data-slot="list-group"]')).toBeNull()
  },
}

export const PlainFieldAreaOpensTheRow: Story = {
  tags: ['!dev', '!autodocs'],
  render: ({ onOpenTask }) => (
    <TasksList grouping="status" onOpen={onOpenTask} />
  ),
  play: async ({ args, canvasElement }) => {
    const field = required(
      canvasElement.querySelector('[data-slot="list-row-field"]'),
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
      .closest('[data-slot="list-row"]')
      ?.querySelector('[data-slot="list-row-title"]')?.textContent
    await expect(args.onOpenTask).toHaveBeenLastCalledWith(
      expect.objectContaining({ title }),
    )
  },
}

export const FieldControlKeepsItsClick: Story = {
  tags: ['!dev', '!autodocs'],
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
}

export const LoadingRowKeepsHeight: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => (
    <div className="grid gap-4">
      <DocumentRow loading />
      <DocumentRow />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const [loadingView, loadedView] = [
      ...canvasElement.querySelectorAll<HTMLElement>('[data-slot="list-view"]'),
    ]
    const rowIn = (view: Element | undefined) =>
      required(view?.querySelector('[data-slot="list-row"]'), 'a row')
    const [skeleton] = within(
      required(loadingView, 'the loading list'),
    ).getAllByRole('status', { name: 'Carregando documento' })

    await expect(required(skeleton, 'a skeleton row')).toHaveAttribute(
      'data-media',
      'icon',
    )
    await expect(skeleton).toHaveAttribute('data-lines', '2')
    await expect(skeleton).toHaveAttribute('data-pills', '1')
    await expect(rowIn(loadingView).getBoundingClientRect().height).toBe(
      rowIn(loadedView).getBoundingClientRect().height,
    )
  },
}

export const WholeRowOpens: Story = {
  tags: ['!dev', '!autodocs'],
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
}

export const TriggerOpensWithTheKeyboard: Story = {
  tags: ['!dev', '!autodocs'],
  render: ({ onOpenTask }) => (
    <TasksList grouping="status" onOpen={onOpenTask} />
  ),
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement)
    const firstBacklog = initialTasks.find((task) => task.status === 'backlog')
    const backlog = within(canvas.getByRole('region', { name: 'Backlog' }))

    canvas.getByRole('button', { name: 'Collapse Backlog' }).focus()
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
}

export const FocusablePropertyForwardsTheClick: Story = {
  tags: ['!dev', '!autodocs'],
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
}

export const PropertyTooltipOnKeyboardFocus: Story = {
  tags: ['!dev', '!autodocs'],
  render: ({ onMenu, onOpen }) => (
    <DocumentRow onMenu={onMenu} onOpen={onOpen} />
  ),
  play: async ({ args, canvasElement }) => {
    const date = dateSurface(canvasElement)

    contractTrigger(canvasElement).focus()
    await userEvent.tab()
    await expect(date).toHaveFocus()
    await waitFor(() => expect(tooltipText(canvasElement)).toBeTruthy())
    await expect(date).toHaveAccessibleDescription(
      tooltipText(canvasElement) ?? '',
    )
    await expect(args.onOpen).not.toHaveBeenCalled()

    date.blur()
    await waitFor(() => expect(tooltipText(canvasElement)).toBeFalsy())
  },
}

export const ActionKeepsItsClick: Story = {
  tags: ['!dev', '!autodocs'],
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
}

export const DisabledTriggerOpensNothing: Story = {
  tags: ['!dev', '!autodocs'],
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
}

const rowOf = (element: HTMLElement) => {
  const row = element.closest<HTMLElement>('[data-slot="list-row"]')
  if (!row) throw new Error('The checkbox is not inside a row.')
  return row
}

const opacityOf = (element: Element | null) =>
  element ? getComputedStyle(element).opacity : 'missing'

export const CheckboxSelectsTheRow: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <ComposedList {...listControlArgs} selection="checkbox" />,
  play: async ({ canvasElement }) => {
    const checkbox = within(canvasElement).getByRole('checkbox', {
      name: 'Selecionar Item 1',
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
}

export const CheckboxOverIconReplacesTheIcon: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <ComposedList {...listControlArgs} selection="icon" />,
  play: async ({ canvasElement }) => {
    const checkbox = within(canvasElement).getByRole('checkbox', {
      name: 'Selecionar Item 1',
    })
    const row = rowOf(checkbox)
    const media = row.querySelector('[data-slot="list-row-select-media"]')
    const control = checkbox.parentElement

    await waitFor(() => expect(opacityOf(media)).toBe('1'))
    await expect(opacityOf(control)).toBe('0')

    checkbox.focus()
    await waitFor(() => expect(opacityOf(control)).toBe('1'))
    await expect(opacityOf(media)).toBe('0')

    await userEvent.click(checkbox)
    await userEvent.unhover(row)
    checkbox.blur()
    await expect(checkbox).toBeChecked()
    await waitFor(() => expect(opacityOf(control)).toBe('1'))
    await expect(opacityOf(media)).toBe('0')
  },
}

export const CheckboxSitsSixteenPixelsBeforeTheIcon: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <ComposedList {...listControlArgs} selection="checkbox" />,
  play: async ({ canvasElement }) => {
    const checkbox = within(canvasElement).getByRole('checkbox', {
      name: 'Selecionar Item 1',
    })
    const icon = rowOf(checkbox).querySelector('[data-slot="icon-frame"]')
    if (!icon) throw new Error('The row did not render its icon.')

    await expect(
      Math.round(
        icon.getBoundingClientRect().left -
          checkbox.getBoundingClientRect().right,
      ),
    ).toBe(16)
  },
}

export const RowsAreTwoPixelsApart: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <ComposedList {...listControlArgs} />,
  play: async ({ canvasElement }) => {
    const [first, second] = canvasElement.querySelectorAll<HTMLElement>(
      '[data-slot="list-group-items"] [data-slot="list-row"]',
    )
    if (!first || !second)
      throw new Error('The first group did not render two rows.')

    await expect(
      Math.round(
        second.getBoundingClientRect().top -
          first.getBoundingClientRect().bottom,
      ),
    ).toBe(2)
  },
}

export const HeaderCellSortsAndFlipsDirection: Story = {
  tags: ['!dev', '!autodocs'],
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
        .closest<HTMLElement>('[data-slot="list-view-header-cell"]'),
      'the title header cell',
    )
    await expect(title).toHaveAttribute('data-sort', 'asc')
    await expect(
      canvas.getByRole('button', { name: 'Ordenar por Criado em' }),
    ).toBeInTheDocument()
  },
}

export const HeaderAndGroupLineUpWithTheRows: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <PlaygroundList {...listControlArgs} header selection="icon" />,
  play: async ({ canvasElement }) => {
    const header = canvasElement.querySelector<HTMLElement>(
      '[data-slot="list-view-header-row"]',
    )
    const group = canvasElement.querySelector<HTMLElement>(
      '[data-slot="list-group-header"]',
    )
    const row = canvasElement.querySelector<HTMLElement>(
      '[data-slot="list-group-items"] [data-slot="list-row"]',
    )
    const title = row?.querySelector('[data-slot="list-row-title"]')
    const field = row?.querySelector('[data-slot="list-row-field"]')
    const groupIcon = group?.querySelector('[data-slot="list-group-icon"]')
    if (!(header && group && row && title && field && groupIcon))
      throw new Error('The list did not render its header, group and row.')
    const [titleHeader, statusHeader] = [
      ...header.querySelectorAll('[data-slot="list-view-header-cell"]'),
    ]
    const status = field.firstElementChild
    if (!(titleHeader && statusHeader && status))
      throw new Error('The header cells or the status field are missing.')

    await expect(heightOf(group)).toBe(40)
    await expect(
      gapBetween(textStartOf(titleHeader), textStartOf(title)),
    ).toBeLessThanOrEqual(1)
    await expect(
      gapBetween(textStartOf(statusHeader), startOf(status)),
    ).toBeLessThanOrEqual(1)
    await expect(
      gapBetween(startOf(groupIcon), textStartOf(title)),
    ).toBeLessThanOrEqual(1)
    for (const surface of field.querySelectorAll(
      '[data-slot="property-surface"]',
    )) {
      await expect(
        gapBetween(centerYOf(surface), centerYOf(row)),
      ).toBeLessThanOrEqual(1)
    }
  },
}
