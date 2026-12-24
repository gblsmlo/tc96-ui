import { Checklist } from '@tc96/patterns'
import { expect, fireEvent, fn, screen, waitFor } from 'storybook/test'
import {
  bareItems,
  ChecklistCanvas,
  checklistArgs,
} from './checklist-fixtures.tsx'
import { checklistPtBr } from '../../vocabulary/pt-br/patterns/checklist.ts'
import preview from '../../../.storybook/preview'

const meta = preview.meta({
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
})

const blurActiveElement = (canvasElement: HTMLElement) =>
  (canvasElement.ownerDocument.activeElement as HTMLElement | null)?.blur()

export const CheckboxReportsCompletion = meta.story({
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
})

export const BlurReportsTheNewTitle = meta.story({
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
})

export const IgnoresBlankRename = meta.story({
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
})

export const DeleteButtonReportsTheItem = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(
      canvas.getByRole('button', { name: 'Excluir Primeira etapa' }),
    )

    await expect(args.onItemDelete).toHaveBeenCalledOnce()
    await expect(args.onItemDelete).toHaveBeenLastCalledWith('first')
  },
})

export const EnterCreatesTheDraft = meta.story({
  args: { newItemTitle: 'Nova etapa' },
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByRole('textbox', { name: 'Novo item' })

    await userEvent.click(input)
    await expect(input).toHaveFocus()
    await userEvent.keyboard('{Enter}')

    await expect(args.onCreate).toHaveBeenCalledOnce()
    await expect(args.onCreate).toHaveBeenLastCalledWith('Nova etapa', false)
  },
})

export const DraftCheckboxCreatesCompleted = meta.story({
  args: { newItemTitle: '  Nova etapa  ' },
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(
      canvas.getByRole('checkbox', { name: 'Concluir novo item' }),
    )

    await expect(args.onCreate).toHaveBeenCalledOnce()
    await expect(args.onCreate).toHaveBeenLastCalledWith('Nova etapa', true)
  },
})

export const IgnoresBlankDraft = meta.story({
  args: { newItemTitle: '   ' },
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByRole('textbox', { name: 'Novo item' })

    await userEvent.click(input)
    await expect(input).toHaveFocus()
    await userEvent.keyboard('{Enter}')

    await expect(args.onCreate).not.toHaveBeenCalled()
  },
})

export const BlankDraftCheckboxIgnoresClicks = meta.story({
  args: { newItemTitle: '   ' },
  play: async ({ args, canvas }) => {
    const checkbox = canvas.getByRole('checkbox', {
      name: 'Concluir novo item',
    })

    await expect(checkbox).toHaveAttribute('aria-disabled', 'true')
    fireEvent.click(checkbox)

    await expect(args.onCreate).not.toHaveBeenCalled()
  },
})

export const CreatingDraftCheckboxIgnoresClicks = meta.story({
  args: { creating: true, newItemTitle: 'Nova etapa' },
  play: async ({ args, canvas }) => {
    const checkbox = canvas.getByRole('checkbox', {
      name: 'Concluir novo item',
    })

    await expect(checkbox).toHaveAttribute('aria-disabled', 'true')
    fireEvent.click(checkbox)

    await expect(args.onCreate).not.toHaveBeenCalled()
  },
})

export const TypingReportsDraftText = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByRole('textbox', { name: 'Novo item' })

    await userEvent.type(input, 'Ab')

    await expect(args.onNewItemTitleChange).toHaveBeenCalledTimes(2)
    await expect(args.onNewItemTitleChange).toHaveBeenNthCalledWith(1, 'A')
    await expect(args.onNewItemTitleChange).toHaveBeenNthCalledWith(2, 'b')
    await expect(input).toHaveValue('')
  },
})

export const EnterOnEmptyListCreatesTheDraft = meta.story({
  args: { items: [], newItemTitle: 'Nova etapa' },
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByRole('textbox', { name: 'Novo item' })

    await userEvent.click(input)
    await expect(input).toHaveFocus()
    await userEvent.keyboard('{Enter}')

    await expect(args.onCreate).toHaveBeenCalledOnce()
    await expect(args.onCreate).toHaveBeenLastCalledWith('Nova etapa', false)
  },
})

export const ReadOnlyCheckboxIgnoresClicks = meta.story({
  args: { readOnly: true },
  play: async ({ args, canvas }) => {
    const checkbox = canvas.getByRole('checkbox', { name: 'Primeira etapa' })

    await expect(checkbox).toHaveAttribute('aria-disabled', 'true')
    fireEvent.click(checkbox)

    await expect(args.onItemCompletionChange).not.toHaveBeenCalled()
  },
})

export const OpensItemSeparatelyFromCompletion = meta.story({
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
})

export const DelegatesAuthorChange = meta.story({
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
})

export const DelegatesDueDateChange = meta.story({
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
})

export const KeyboardReachesRowControls = meta.story({
  play: async ({ canvas, canvasElement, userEvent }) => {
    const rowControls = (title: string) => [
      canvas.getByRole('button', { name: `Reordenar ${title}` }),
      canvas.getByRole('checkbox', { name: title }),
      canvas.getByRole('textbox', { name: `Título: ${title}` }),
      canvas.getByRole('button', { name: `Excluir ${title}` }),
    ]

    blurActiveElement(canvasElement)
    for (const control of [
      ...rowControls('Primeira etapa'),
      ...rowControls('Segunda etapa'),
      canvas.getByRole('textbox', { name: 'Novo item' }),
    ]) {
      await userEvent.tab()
      await expect(control).toHaveFocus()
    }
  },
})

export const HandleMovesItemWithAltArrow = meta.story({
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
})

export const PlainHandleMovesItemWithAltArrow = meta.story({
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
})
