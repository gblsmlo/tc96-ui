import { PlusIcon } from '@phosphor-icons/react'
import {
  type RecordGroupProps,
  RecordGroup,
  RecordGroupAction,
  RecordGroupActionMenu,
  type RecordGroupFilterValues,
  RecordGroupSubgroup,
  RecordGroupView,
} from '@tc96/patterns'
import { expect, fireEvent, fn, screen, waitFor, within } from 'storybook/test'
import preview from '../../../../.storybook/preview'
import { metaComponent } from '../../../test-utils/meta-component'
import {
  linkedRecordsSchema,
  linkedRecordsValue,
  RecordGroupCanvas,
  signatureSchema,
  signatureValue,
  singleActionSchema,
  singleActionValue,
  todoSchema,
  todoValue,
} from './record-group-fixtures'
import {
  ComposedFilter,
  ContractRows,
  EditableRowsGroup,
  historyFooter,
  recordGroupArgs,
} from './record-group-harness'

type BehaviorsArgs = RecordGroupProps & {
  onAdd?: (id?: string) => void
  onFilterValuesChange?: (values: RecordGroupFilterValues) => void
  onItemAction?: (itemId: string, actionId: string, value?: string) => void
  onItemCheckedChange?: (itemId: string, checked: boolean) => void
  onSortChange?: (value: string) => void
  onValueChange?: (next: unknown, details: { id: string }) => void
}

const meta = preview.type<{ args: BehaviorsArgs }>().meta({
  args: recordGroupArgs,
  component: metaComponent<BehaviorsArgs>(RecordGroup),
  decorators: [RecordGroupCanvas],
  tags: ['!autodocs'],
  title: 'Patterns/RecordGroup/Behaviors',
})

interface User {
  click: (element: Element) => Promise<void>
  keyboard: (text: string) => Promise<void>
}

type Canvas = Pick<ReturnType<typeof within>, 'getByRole' | 'queryByText'>

const box = (element: Element) => element.getBoundingClientRect()

const middleOf = (element: Element) =>
  box(element).top + box(element).height / 2

const chooseOption = async (user: User, select: Element, name: string) => {
  await user.click(select)
  await user.click(await screen.findByRole('option', { name }))
  await waitFor(() => expect(screen.queryByRole('listbox')).toBeNull())
}

const titleOf = (canvas: Canvas) =>
  canvas.getByRole('button', { name: 'Contract' })

const closeGroup = async (canvas: Canvas, user: User) => {
  await user.click(titleOf(canvas))
  await waitFor(() => expect(canvas.queryByText('Amount')).toBeNull())
}

const openMenu = async (user: User, trigger: Element) => {
  await user.click(trigger)
  const menu = await screen.findByRole('menu')
  await waitFor(() => expect(menu).toBeVisible())
  return within(menu)
}

const openSubmenu = async (
  user: User,
  trigger: HTMLElement,
  firstItem: string,
) => {
  trigger.focus()
  await user.keyboard('{ArrowRight}')
  const item = await screen.findByText(firstItem, {
    selector: '[role^="menuitem"] *, [role^="menuitem"]',
  })
  const submenu = item.closest<HTMLElement>('[role="menu"]')
  if (!submenu) throw new Error('No submenu opened')
  await waitFor(() => expect(submenu).toBeVisible())
  return within(submenu)
}

const closeMenus = async (user: User) => {
  await user.keyboard('{Escape}{Escape}')
  await waitFor(() => expect(screen.queryByRole('menu')).toBeNull())
}

export const TitleClosesAndReopensTheGroup = meta.story({
  args: { footer: historyFooter, onOpenChange: fn() },
  play: async ({ args, canvas, userEvent }) => {
    await closeGroup(canvas, userEvent)
    await expect(titleOf(canvas)).toHaveAttribute('aria-expanded', 'false')
    await expect(canvas.queryByText('View history')).toBeNull()
    await expect(args.onOpenChange).toHaveBeenLastCalledWith(false)

    await userEvent.click(titleOf(canvas))
    await waitFor(() => expect(canvas.getByText('Amount')).toBeVisible())
    await expect(titleOf(canvas)).toHaveAttribute('aria-expanded', 'true')
    await expect(args.onOpenChange).toHaveBeenLastCalledWith(true)
    await expect(args.onOpenChange).toHaveBeenCalledTimes(2)
  },
})

export const ControlledGroupOnlyReportsTheToggle = meta.story({
  args: { onOpenChange: fn(), open: false },
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(titleOf(canvas))
    await expect(args.onOpenChange).toHaveBeenCalledWith(true)
    await expect(titleOf(canvas)).toHaveAttribute('aria-expanded', 'false')
  },
})

export const ActionsStayUsableWhenClosed = meta.story({
  args: { onAdd: fn() },
  render: ({ onAdd, ...args }) => (
    <RecordGroup
      {...args}
      actions={
        <RecordGroupAction
          icon={PlusIcon}
          label="Add property"
          onClick={() => onAdd?.()}
        />
      }
    />
  ),
  play: async ({ args, canvas, userEvent }) => {
    await closeGroup(canvas, userEvent)
    await userEvent.click(canvas.getByRole('button', { name: 'Add property' }))
    await expect(titleOf(canvas)).toHaveAttribute('aria-expanded', 'false')
    await expect(args.onAdd).toHaveBeenCalledOnce()
  },
})

export const ActionMenuReportsTheChosenItem = meta.story({
  args: { onAdd: fn() },
  render: ({ onAdd }) => (
    <RecordGroupActionMenu
      icon={PlusIcon}
      items={[
        { id: 'invoice', label: 'Invoice' },
        { id: 'document', label: 'Document' },
      ]}
      label="Add record"
      onSelect={(id) => onAdd?.(id)}
    />
  ),
  play: async ({ args, canvas, userEvent }) => {
    const menu = await openMenu(
      userEvent,
      canvas.getByRole('button', { name: 'Add record' }),
    )
    await userEvent.click(menu.getByRole('menuitem', { name: 'Document' }))
    await waitFor(() => expect(screen.queryByRole('menu')).toBeNull())
    await expect(args.onAdd).toHaveBeenCalledWith('document')
  },
})

export const SubgroupOpensAndClosesFromItsTitle = meta.story({
  args: { onOpenChange: fn() },
  render: ({ onOpenChange }) => (
    <RecordGroupSubgroup onOpenChange={onOpenChange} title="Fees">
      <ContractRows />
    </RecordGroupSubgroup>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const title = canvas.getByRole('button', { name: 'Fees' })
    await expect(canvas.queryByText('Amount')).toBeNull()

    await userEvent.click(title)
    await waitFor(() => expect(canvas.getByText('Amount')).toBeVisible())
    await expect(args.onOpenChange).toHaveBeenLastCalledWith(true)

    await userEvent.click(title)
    await waitFor(() => expect(canvas.queryByText('Amount')).toBeNull())
    await expect(args.onOpenChange).toHaveBeenLastCalledWith(false)
  },
})

export const FilterReportsTheCheckedOption = meta.story({
  args: { onFilterValuesChange: fn() },
  render: ({ onFilterValuesChange }) => (
    <ComposedFilter onFilterValuesChange={onFilterValuesChange} />
  ),
  play: async ({ args, canvas, userEvent }) => {
    const menu = await openMenu(
      userEvent,
      canvas.getByRole('button', { name: 'Filter' }),
    )
    const types = await openSubmenu(
      userEvent,
      menu.getByRole('menuitem', { name: 'Type' }),
      'All types',
    )
    await userEvent.click(
      types.getByRole('menuitemcheckbox', { name: 'Contract' }),
    )
    await closeMenus(userEvent)
    await expect(args.onFilterValuesChange).toHaveBeenCalledWith({
      type: ['contract'],
    })
  },
})

export const ClearFiltersEmptiesEveryFieldOnce = meta.story({
  args: { onFilterValuesChange: fn() },
  render: ({ onFilterValuesChange }) => (
    <ComposedFilter
      initialValues={{ type: ['contract'] }}
      onFilterValuesChange={onFilterValuesChange}
    />
  ),
  play: async ({ args, canvas, userEvent }) => {
    const menu = await openMenu(
      userEvent,
      canvas.getByRole('button', { name: 'Filter (1)' }),
    )
    const clear = menu.getByRole('menuitem', { name: 'Clear filters' })
    await userEvent.click(clear)
    await expect(args.onFilterValuesChange).toHaveBeenCalledWith({})

    await waitFor(() => expect(clear).toHaveAttribute('aria-disabled', 'true'))
    fireEvent.click(clear)
    await expect(args.onFilterValuesChange).toHaveBeenCalledOnce()

    await closeMenus(userEvent)
    await expect(canvas.getByRole('button', { name: 'Filter' })).toBeVisible()
  },
})

export const SortReportsAndShowsTheChosenOption = meta.story({
  args: { onSortChange: fn() },
  render: ({ onSortChange }) => <ComposedFilter onSortChange={onSortChange} />,
  play: async ({ args, canvas, userEvent }) => {
    const menu = await openMenu(
      userEvent,
      canvas.getByRole('button', { name: 'Filter' }),
    )
    const sort = menu.getByRole('menuitem', { name: /^Sort/ })
    await expect(sort).toHaveTextContent('Closest')
    const options = await openSubmenu(userEvent, sort, 'Farthest')
    await userEvent.click(
      options.getByRole('menuitemradio', { name: 'Farthest' }),
    )
    await expect(args.onSortChange).toHaveBeenCalledWith('farthest')
    await expect(sort).toHaveTextContent('Farthest')
    await closeMenus(userEvent)
  },
})

export const ItemMenuReportsTheItemAndTheAction = meta.story({
  args: { onItemAction: fn() },
  render: ({ onItemAction }) => (
    <RecordGroupView
      onItemAction={onItemAction}
      schema={linkedRecordsSchema}
      value={linkedRecordsValue}
    />
  ),
  play: async ({ args, canvas, userEvent }) => {
    const menu = await openMenu(
      userEvent,
      canvas.getByRole('button', { name: 'Ações: Invoice 118' }),
    )
    await userEvent.click(menu.getByRole('menuitem', { name: 'Unlink' }))
    await waitFor(() => expect(screen.queryByRole('menu')).toBeNull())
    await expect(args.onItemAction).toHaveBeenCalledWith('invoice', 'unlink')
  },
})

export const RowReportsItsCheckboxAndTheChosenOption = meta.story({
  args: { onItemAction: fn(), onItemCheckedChange: fn() },
  render: ({ onItemAction, onItemCheckedChange }) => (
    <RecordGroupView
      onItemAction={onItemAction}
      onItemCheckedChange={onItemCheckedChange}
      schema={todoSchema}
      value={todoValue}
    />
  ),
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(
      canvas.getByRole('checkbox', { name: 'Concluir: Review the draft' }),
    )
    await expect(args.onItemCheckedChange).toHaveBeenCalledWith('draft', true)

    const menu = await openMenu(
      userEvent,
      canvas.getByRole('button', { name: 'Ações: Review the draft' }),
    )
    const choices = await openSubmenu(
      userEvent,
      menu.getByRole('menuitem', { name: 'Move to' }),
      'This week',
    )
    await expect(
      choices.getByRole('menuitemradio', { name: 'Later' }),
    ).toBeChecked()
    await userEvent.click(
      choices.getByRole('menuitemradio', { name: 'This week' }),
    )
    await expect(args.onItemAction).toHaveBeenCalledWith(
      'draft',
      'queue',
      'week',
    )
    await waitFor(() => expect(screen.queryByRole('menu')).toBeNull())
  },
})

export const SingleItemActionNeedsNoMenu = meta.story({
  args: { onItemAction: fn() },
  render: ({ onItemAction }) => (
    <RecordGroupView
      onItemAction={onItemAction}
      schema={singleActionSchema}
      value={singleActionValue}
    />
  ),
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(
      canvas.getByRole('button', { name: 'Copy link: Service agreement 2026' }),
    )
    await expect(screen.queryByRole('menu')).toBeNull()
    await expect(args.onItemAction).toHaveBeenCalledWith('contract', 'copy')
  },
})

export const ScheduleReportsAnAllDayChange = meta.story({
  args: { onValueChange: fn() },
  render: ({ onValueChange }) => (
    <RecordGroupView
      locale="en-US"
      onValueChange={onValueChange}
      schema={signatureSchema}
      timeZone="UTC"
      value={signatureValue}
    />
  ),
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: /^Signing: / }))
    const popup = await screen.findByRole('dialog', { name: 'Signing' })
    await waitFor(() => expect(popup).toBeVisible())
    await expect(within(popup).queryByText(/repeat|reminder/i)).toBeNull()
    await userEvent.click(within(popup).getByRole('switch'))
    await userEvent.keyboard('{Escape}')
    await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull())

    await expect(args.onValueChange).toHaveBeenLastCalledWith(
      expect.objectContaining({ signing: { allDay: true, day: '2026-11-30' } }),
      { id: 'signing' },
    )
  },
})

export const FooterCannotBeFocusedWhileClosing = meta.story({
  args: { footer: historyFooter },
  play: async ({ canvas, userEvent }) => {
    const footer = canvas.getByRole('button', { name: 'View history' })
    footer.focus()
    await expect(footer).toHaveFocus()

    await userEvent.click(titleOf(canvas))
    await expect(footer).toBeInTheDocument()
    footer.focus()
    await expect(footer).not.toHaveFocus()
  },
})

export const EditingARowKeepsTheRowsAligned = meta.story({
  render: () => <EditableRowsGroup />,
  play: async ({ canvas, userEvent }) => {
    const name = canvas.getByRole('textbox', { name: 'Name' })
    await userEvent.clear(name)
    await userEvent.type(name, 'Final agreement')
    await userEvent.tab()
    await chooseOption(
      userEvent,
      canvas.getByRole('combobox', { name: /^Stage/ }),
      'Done',
    )

    await expect(canvas.getByRole('textbox', { name: 'Name' })).toHaveValue(
      'Final agreement',
    )
    const values = canvas.getAllByRole('definition')
    for (const [index, term] of canvas.getAllByRole('term').entries())
      await expect(
        Math.abs(middleOf(term) - middleOf(values[index] as HTMLElement)),
      ).toBeLessThanOrEqual(3)
  },
})
