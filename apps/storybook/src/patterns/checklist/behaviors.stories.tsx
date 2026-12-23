import type { Meta, StoryObj } from '@storybook/react-vite'
import { Checklist } from '@tc96/patterns'
import { expect, fireEvent, fn, screen, waitFor } from 'storybook/test'
import {
  bareItems,
  ChecklistCanvas,
  checklistArgs,
  dueDateFromToday,
} from './checklist-fixtures.tsx'
import { checklistPtBr } from '../../vocabulary/pt-br/patterns/checklist.ts'

const meta = {
  title: 'Patterns/Checklist/Behaviors',
  component: Checklist,
  decorators: [ChecklistCanvas],
  tags: ['!autodocs'],
  args: {
    ...checklistPtBr,
    ...checklistArgs,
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
} satisfies Meta<typeof Checklist>

export default meta

type Story = StoryObj<typeof meta>

const blurActiveElement = (canvasElement: HTMLElement) =>
  (canvasElement.ownerDocument.activeElement as HTMLElement | null)?.blur()

export const CheckboxReportsCompletion: Story = {
  play: async ({ args, canvas, userEvent }) => {
    const checkbox = canvas.getByRole('checkbox', { name: 'Primeira etapa' })

    await userEvent.click(checkbox)

    await expect(args.onItemCompletionChange).toHaveBeenCalledOnce()
    await expect(args.onItemCompletionChange).toHaveBeenLastCalledWith(
      'first',
      true,
    )
    await expect(checkbox).not.toBeChecked()
  },
}

export const BlurReportsTheNewTitle: Story = {
  play: async ({ args, canvas, canvasElement, userEvent }) => {
    const title = canvas.getByRole('textbox', {
      name: 'Título: Primeira etapa',
    })

    await userEvent.clear(title)
    await userEvent.type(title, 'Etapa revisada')
    await userEvent.click(canvasElement.ownerDocument.body)

    await expect(args.onItemRename).toHaveBeenCalledOnce()
    await expect(args.onItemRename).toHaveBeenLastCalledWith(
      'first',
      'Etapa revisada',
    )
  },
}

export const IgnoresBlankRename: Story = {
  play: async ({ args, canvas, canvasElement, userEvent }) => {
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

export const DeleteButtonReportsTheItem: Story = {
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(
      canvas.getByRole('button', { name: 'Excluir Primeira etapa' }),
    )

    await expect(args.onItemDelete).toHaveBeenCalledOnce()
    await expect(args.onItemDelete).toHaveBeenLastCalledWith('first')
  },
}

export const EnterCreatesTheDraft: Story = {
  args: { newItemTitle: 'Nova etapa' },
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByRole('textbox', { name: 'Novo item' })

    await userEvent.click(input)
    await expect(input).toHaveFocus()
    await userEvent.keyboard('{Enter}')

    await expect(args.onCreate).toHaveBeenCalledOnce()
    await expect(args.onCreate).toHaveBeenLastCalledWith('Nova etapa', false)
  },
}

export const DraftCheckboxCreatesCompleted: Story = {
  args: { newItemTitle: '  Nova etapa  ' },
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(
      canvas.getByRole('checkbox', { name: 'Concluir novo item' }),
    )

    await expect(args.onCreate).toHaveBeenCalledOnce()
    await expect(args.onCreate).toHaveBeenLastCalledWith('Nova etapa', true)
  },
}

export const IgnoresBlankDraft: Story = {
  args: { newItemTitle: '   ' },
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByRole('textbox', { name: 'Novo item' })

    await userEvent.click(input)
    await expect(input).toHaveFocus()
    await userEvent.keyboard('{Enter}')

    await expect(args.onCreate).not.toHaveBeenCalled()
  },
}

export const BlankDraftCheckboxIgnoresClicks: Story = {
  args: { newItemTitle: '   ' },
  play: async ({ args, canvas }) => {
    const checkbox = canvas.getByRole('checkbox', {
      name: 'Concluir novo item',
    })

    await expect(checkbox).toHaveAttribute('aria-disabled', 'true')
    fireEvent.click(checkbox)

    await expect(args.onCreate).not.toHaveBeenCalled()
  },
}

export const CreatingDraftCheckboxIgnoresClicks: Story = {
  args: { creating: true, newItemTitle: 'Nova etapa' },
  play: async ({ args, canvas }) => {
    fireEvent.click(
      canvas.getByRole('checkbox', { name: 'Concluir novo item' }),
    )

    await expect(args.onCreate).not.toHaveBeenCalled()
  },
}

export const TypingReportsDraftText: Story = {
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByRole('textbox', { name: 'Novo item' })

    await userEvent.type(input, 'Ab')

    await expect(args.onNewItemTitleChange).toHaveBeenCalledTimes(2)
    await expect(args.onNewItemTitleChange).toHaveBeenNthCalledWith(1, 'A')
    await expect(args.onNewItemTitleChange).toHaveBeenNthCalledWith(2, 'b')
    await expect(input).toHaveValue('')
  },
}

export const HeaderCountsCompleted: Story = {
  play: async ({ canvas }) => {
    const progressbar = canvas.getByRole('progressbar', {
      name: '1 de 2 concluídos',
    })

    await expect(progressbar).toHaveAttribute('aria-valuenow', '1')
    await expect(progressbar).toHaveAttribute('aria-valuemax', '2')
    await expect(canvas.getByText('1/2')).toBeVisible()
  },
}

export const EmptyListShowsNoProgress: Story = {
  args: { items: [] },
  play: async ({ canvas }) => {
    await expect(
      canvas.getByRole('textbox', { name: 'Novo item' }),
    ).toBeVisible()
    await expect(canvas.queryByRole('progressbar')).toBeNull()
  },
}

export const EmptyListHasNoDraftCheckbox: Story = {
  args: { items: [], newItemTitle: 'Nova etapa' },
  play: async ({ canvas }) => {
    await expect(
      canvas.getByRole('textbox', { name: 'Novo item' }),
    ).toBeVisible()
    await expect(canvas.queryByRole('checkbox')).toBeNull()
  },
}

export const EnterOnEmptyListCreatesTheDraft: Story = {
  args: { items: [], newItemTitle: 'Nova etapa' },
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByRole('textbox', { name: 'Novo item' })

    await userEvent.click(input)
    await expect(input).toHaveFocus()
    await userEvent.keyboard('{Enter}')

    await expect(args.onCreate).toHaveBeenCalledOnce()
    await expect(args.onCreate).toHaveBeenLastCalledWith('Nova etapa', false)
  },
}

export const ReadOnlyCheckboxIgnoresClicks: Story = {
  args: { readOnly: true },
  play: async ({ args, canvas }) => {
    const checkbox = canvas.getByRole('checkbox', { name: 'Primeira etapa' })

    await expect(checkbox).toHaveAttribute('aria-disabled', 'true')
    fireEvent.click(checkbox)

    await expect(args.onItemCompletionChange).not.toHaveBeenCalled()
  },
}

export const OpensItemSeparatelyFromCompletion: Story = {
  args: { onItemClick: fn() },
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(
      canvas.getByRole('button', { name: 'Abrir Primeira etapa' }),
    )
    await expect(args.onItemClick).toHaveBeenCalledOnce()
    await expect(args.onItemClick).toHaveBeenLastCalledWith(bareItems[0])
    await expect(args.onItemCompletionChange).not.toHaveBeenCalled()

    await userEvent.click(
      canvas.getByRole('checkbox', { name: 'Primeira etapa' }),
    )
    await expect(args.onItemCompletionChange).toHaveBeenCalledOnce()
    await expect(args.onItemClick).toHaveBeenCalledOnce()
  },
}

export const OpenableTitlesCannotBeRenamed: Story = {
  args: { onItemClick: fn() },
  play: async ({ canvas }) => {
    await expect(
      canvas.getByRole('button', { name: 'Abrir Primeira etapa' }),
    ).toBeVisible()
    await expect(canvas.queryByRole('textbox', { name: /^Título/ })).toBeNull()
  },
}

export const DelegatesAuthorChange: Story = {
  args: { items: [{ ...bareItems[0], authorId: 'gabriel' }] },
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(
      canvas.getByRole('combobox', { name: 'Autor: Gabriel Melo' }),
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
  args: {
    items: [{ ...bareItems[0], dueDate: '2026-10-01T12:00:00.000Z' }],
  },
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: /^Prazo:/ }))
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

export const UndefinedHidesMetadataAndNullShowsItEmpty: Story = {
  args: {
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
  },
  play: async ({ canvas }) => {
    await expect(canvas.getAllByRole('listitem')).toHaveLength(2)
    await expect(canvas.getAllByText('Sem prazo')).toHaveLength(1)
    await expect(canvas.getAllByRole('img', { name: /^Autor:/ })).toHaveLength(
      1,
    )
  },
}

export const DueDatesMarkStatusAndNearDays: Story = {
  args: {
    items: [
      { ...bareItems[0], dueDate: dueDateFromToday(-3), id: 'late' },
      { ...bareItems[0], dueDate: dueDateFromToday(-1), id: 'yesterday' },
      { ...bareItems[0], dueDate: dueDateFromToday(0), id: 'today' },
      { ...bareItems[0], dueDate: dueDateFromToday(3), id: 'soon' },
      { ...bareItems[0], dueDate: null, id: 'none' },
    ],
    readOnly: true,
    timeZone: 'UTC',
  },
  play: async ({ canvas, canvasElement }) => {
    const statuses = Array.from(
      canvasElement.querySelectorAll('[data-due]'),
      (element) => element.getAttribute('data-due'),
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
  args: { items: [bareItems[0]] },
  play: async ({ canvas }) => {
    await expect(
      canvas.getByRole('button', { name: 'Reordenar Primeira etapa' }),
    ).toBeDisabled()
  },
}

export const KeyboardReachesRowControls: Story = {
  play: async ({ canvas, canvasElement, userEvent }) => {
    const expected = [
      canvas.getByRole('checkbox', { name: 'Primeira etapa' }),
      canvas.getByRole('textbox', { name: 'Título: Primeira etapa' }),
      canvas.getByRole('button', { name: 'Excluir Primeira etapa' }),
      canvas.getByRole('checkbox', { name: 'Segunda etapa' }),
      canvas.getByRole('textbox', { name: 'Título: Segunda etapa' }),
      canvas.getByRole('button', { name: 'Excluir Segunda etapa' }),
      canvas.getByRole('textbox', { name: 'Novo item' }),
    ]
    const handles = canvas.getAllByRole('button', { name: /^Reordenar/ })

    blurActiveElement(canvasElement)
    for (const element of expected) {
      await userEvent.tab()
      if (handles.some((handle) => handle === document.activeElement))
        await userEvent.tab()
      await expect(element).toHaveFocus()
    }
  },
}

export const HandleMovesItemWithAltArrow: Story = {
  play: async ({ args, canvas, canvasElement, userEvent }) => {
    const handle = canvas.getByRole('button', {
      name: 'Reordenar Primeira etapa',
    })

    blurActiveElement(canvasElement)
    await userEvent.tab()
    await expect(handle).toHaveFocus()
    await userEvent.keyboard('{Alt>}{ArrowDown}{/Alt}')

    await expect(args.onItemMove).toHaveBeenCalledOnce()
    await expect(args.onItemMove).toHaveBeenLastCalledWith('first', 1)

    await userEvent.tab()
    await waitFor(() => expect(screen.queryByRole('tooltip')).toBeNull())
  },
}

export const PlainHandleMovesItemWithAltArrow: Story = {
  args: { variant: 'plain' },
  play: async ({ args, canvas, canvasElement, userEvent }) => {
    const handle = canvas.getByRole('button', {
      name: 'Reordenar Primeira etapa',
    })

    blurActiveElement(canvasElement)
    await userEvent.tab()
    await expect(handle).toHaveFocus()
    await userEvent.keyboard('{Alt>}{ArrowDown}{/Alt}')

    await expect(args.onItemMove).toHaveBeenCalledOnce()
    await expect(args.onItemMove).toHaveBeenLastCalledWith('first', 1)

    await userEvent.tab()
    await waitFor(() => expect(screen.queryByRole('tooltip')).toBeNull())
  },
}

export const HandleSitsOutsideTheCard: Story = {
  play: async ({ canvas }) => {
    const handle = canvas.getByRole('button', {
      name: 'Reordenar Primeira etapa',
    })

    await expect(handle.getBoundingClientRect().right).toBeLessThan(
      canvas.getByRole('list').getBoundingClientRect().left,
    )
  },
}

export const PlainHandleSitsBeforeTheCheckbox: Story = {
  args: { variant: 'plain' },
  play: async ({ canvas }) => {
    const handle = canvas.getByRole('button', {
      name: 'Reordenar Primeira etapa',
    })
    const checkbox = canvas.getByRole('checkbox', { name: 'Primeira etapa' })

    await expect(handle.getBoundingClientRect().right).toBeLessThan(
      checkbox.getBoundingClientRect().left,
    )
  },
}
