import { ChecklistGroup } from '@tc96/patterns'
import { expect, fireEvent, fn, screen, waitFor, within } from 'storybook/test'
import { bareItems, ChecklistCanvas } from '../checklist/checklist-fixtures.tsx'
import {
  checklistGroupArgs,
  statusFilter,
} from './checklist-group-fixtures.tsx'
import { ChecklistGroupBeforeButton } from './checklist-group-harness.tsx'
import { checklistGroupPtBr } from '../checklist/fixtures/checklist-texts.ts'
import preview from '../../../.storybook/preview'

const meta = preview.meta({
  title: 'Patterns/ChecklistGroup/Behaviors',
  component: ChecklistGroup,
  decorators: [ChecklistCanvas],
  tags: ['!autodocs'],
  args: {
    ...checklistGroupPtBr,
    ...checklistGroupArgs,
    items: bareItems,
    onCreate: fn(),
    onItemAuthorChange: fn(),
    onItemCompletionChange: fn(),
    onItemDelete: fn(),
    onItemDueDateChange: fn(),
    onItemMove: fn(),
    onItemRename: fn(),
    onNewItemTitleChange: fn(),
  },
})

export const AddButtonOpensFocusedDraft = meta.story({
  args: { emptyState: 'add-button', items: [] },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(
      canvas.getByRole('button', { name: 'Adicionar etapas' }),
    )

    await expect(canvas.getByRole('region', { name: 'Etapas' })).toBeVisible()
    await waitFor(() =>
      expect(canvas.getByRole('textbox', { name: 'Novo item' })).toHaveFocus(),
    )
  },
})

export const EscapeOnEmptyDraftRestoresAddButton = meta.story({
  args: { emptyState: 'add-button', items: [] },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(
      canvas.getByRole('button', { name: 'Adicionar etapas' }),
    )
    await waitFor(() =>
      expect(canvas.getByRole('textbox', { name: 'Novo item' })).toHaveFocus(),
    )

    await userEvent.keyboard('{Escape}')

    await waitFor(() => expect(canvas.queryByRole('region')).toBeNull())
    await waitFor(() =>
      expect(
        canvas.getByRole('button', { name: 'Adicionar etapas' }),
      ).toHaveFocus(),
    )
  },
})

export const AddActionExpandsAndFocusesDraft = meta.story({
  play: async ({ canvas, userEvent }) => {
    const toggle = within(canvas.getByRole('heading', { level: 2 })).getByRole(
      'button',
    )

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
})

export const DraftStillCreatesWithoutAddAction = meta.story({
  args: { newItemTitle: 'Nova etapa', showAddAction: false },
  play: async ({ args, canvas, userEvent }) => {
    await expect(
      canvas.queryByRole('button', { name: 'Adicionar etapas' }),
    ).toBeNull()
    const input = canvas.getByRole('textbox', { name: 'Novo item' })

    await userEvent.click(input)
    await expect(input).toHaveFocus()
    await userEvent.keyboard('{Enter}')

    await expect(args.onCreate).toHaveBeenCalledOnce()
    await expect(args.onCreate).toHaveBeenLastCalledWith('Nova etapa', false)
  },
})

export const FilterReportsSelectedValues = meta.story({
  args: { filter: { ...statusFilter, onFilterValuesChange: fn() } },
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(
      canvas.getByRole('button', { name: 'Filtrar etapas' }),
    )
    const menu = await screen.findByRole('menu')
    await waitFor(() => expect(menu).toBeVisible())
    await userEvent.click(
      within(menu).getByRole('menuitem', { name: 'Status' }),
    )
    const done = await screen.findByRole('menuitemcheckbox', {
      name: 'Concluídas',
    })
    await waitFor(() => expect(done).toBeVisible())
    fireEvent.click(done)

    await expect(args.filter?.onFilterValuesChange).toHaveBeenLastCalledWith({
      status: ['done'],
    })

    await userEvent.keyboard('{Escape}{Escape}')
    await waitFor(() => expect(screen.queryByRole('menu')).toBeNull())
  },
})

export const ReadOnlyAddButtonIsSkippedByTab = meta.story({
  args: { emptyState: 'add-button', items: [], readOnly: true },
  render: (args) => <ChecklistGroupBeforeButton {...args} />,
  play: async ({ canvas, userEvent }) => {
    await expect(
      canvas.getByRole('button', { name: 'Adicionar etapas' }),
    ).toBeVisible()

    await userEvent.tab()

    await expect(canvas.getByRole('button', { name: 'Salvar' })).toHaveFocus()
  },
})

export const ReadOnlyStillOpensTheFilter = meta.story({
  args: {
    filter: { ...statusFilter, onFilterValuesChange: fn() },
    readOnly: true,
  },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(
      canvas.getByRole('button', { name: 'Filtrar etapas' }),
    )

    const menu = await screen.findByRole('menu')
    await waitFor(() => expect(menu).toBeVisible())
    await expect(menu).toBeVisible()

    await userEvent.keyboard('{Escape}')
    await waitFor(() => expect(screen.queryByRole('menu')).toBeNull())
  },
})
