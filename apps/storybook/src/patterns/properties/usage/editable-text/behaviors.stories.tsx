import { EditableText } from '@tc96/patterns'
import { expect, fn, userEvent } from 'storybook/test'
import preview from '../../../../../.storybook/preview'
import { EditableTextCanvas } from './editable-text-fixtures'
import { StatefulEditableText } from './editable-text-harness'

const meta = preview.meta({
  args: {
    ariaLabel: 'Título',
    onCommit: fn((_value: string | null) => {}),
    value: 'Contrato',
  },
  component: EditableText,
  decorators: [EditableTextCanvas],
  tags: ['!autodocs'],
  title: 'Patterns/Properties/EditableText/Behaviors',
})

const untitled = {
  emptyValue: 'Sem título',
  revertWhenEmpty: true,
  value: 'Sem título',
}

const listenForDialogEscape = () => {
  const onDialogEscape = fn()
  const listener = (event: KeyboardEvent) => {
    if (event.key === 'Escape') onDialogEscape()
  }
  document.addEventListener('keydown', listener)

  return {
    onDialogEscape,
    stop: () => document.removeEventListener('keydown', listener),
  }
}

export const BlurCommitsOnce = meta.story({
  render: (args) => <StatefulEditableText {...args} />,
  play: async ({ args, canvas }) => {
    const field = canvas.getByRole('textbox', { name: 'Título' })

    await userEvent.clear(field)
    await userEvent.type(field, 'Contrato assinado')
    await expect(args.onCommit).not.toHaveBeenCalled()
    await userEvent.tab()
    await expect(args.onCommit).toHaveBeenCalledWith('Contrato assinado')

    await userEvent.click(field)
    await userEvent.tab()
    await expect(args.onCommit).toHaveBeenCalledOnce()
  },
})

export const EnterCommitsFromTheKeyboard = meta.story({
  play: async ({ args, canvas }) => {
    await userEvent.tab()
    await expect(canvas.getByRole('textbox', { name: 'Título' })).toHaveFocus()
    await userEvent.keyboard('{End} assinado{Enter}')

    await expect(args.onCommit).toHaveBeenCalledOnce()
    await expect(args.onCommit).toHaveBeenCalledWith('Contrato assinado')
  },
})

export const EnterAddsALineWhenMultiline = meta.story({
  args: { ariaLabel: 'Descrição', multiline: true, value: 'Resumo' },
  play: async ({ args, canvas }) => {
    const field = canvas.getByRole('textbox', { name: 'Descrição' })

    await userEvent.click(field)
    await userEvent.keyboard('{End}{Enter}Anexos')

    await expect(field).toHaveValue('Resumo\nAnexos')
    await expect(args.onCommit).not.toHaveBeenCalled()
  },
})

export const CommitTrimsTheText = meta.story({
  play: async ({ args, canvas }) => {
    const field = canvas.getByRole('textbox', { name: 'Título' })

    await userEvent.clear(field)
    await userEvent.type(field, '  Contrato assinado  ')
    await userEvent.tab()

    await expect(args.onCommit).toHaveBeenCalledOnce()
    await expect(args.onCommit).toHaveBeenCalledWith('Contrato assinado')
  },
})

export const AddingOnlySpacesCommitsNothing = meta.story({
  play: async ({ args, canvas }) => {
    await userEvent.type(canvas.getByRole('textbox', { name: 'Título' }), '  ')
    await userEvent.tab()

    await expect(args.onCommit).not.toHaveBeenCalled()
  },
})

export const EmptyingCommitsNull = meta.story({
  play: async ({ args, canvas }) => {
    const field = canvas.getByRole('textbox', { name: 'Título' })

    await userEvent.clear(field)
    await userEvent.type(field, '  ')
    await userEvent.tab()

    await expect(args.onCommit).toHaveBeenCalledOnce()
    await expect(args.onCommit).toHaveBeenCalledWith(null)
  },
})

export const EmptyingRestoresARequiredText = meta.story({
  args: { revertWhenEmpty: true },
  play: async ({ args, canvas }) => {
    const field = canvas.getByRole('textbox', { name: 'Título' })

    await userEvent.clear(field)
    await userEvent.tab()

    await expect(field).toHaveValue('Contrato')
    await expect(args.onCommit).not.toHaveBeenCalled()
  },
})

export const FocusClearsTheEmptyValue = meta.story({
  args: untitled,
  play: async ({ args, canvas }) => {
    const field = canvas.getByRole('textbox', { name: 'Título' })

    await userEvent.click(field)
    await expect(field).toHaveValue('')
    await userEvent.tab()

    await expect(field).toHaveValue('Sem título')
    await expect(args.onCommit).not.toHaveBeenCalled()
  },
})

export const CommittedTextStaysUntilTheValueChanges = meta.story({
  play: async ({ args, canvas }) => {
    const field = canvas.getByRole('textbox', { name: 'Título' })

    await userEvent.clear(field)
    await userEvent.type(field, 'Contrato assinado')
    await userEvent.tab()

    await expect(args.onCommit).toHaveBeenCalledOnce()
    await expect(field).toHaveValue('Contrato assinado')
  },
})

export const EscapeDropsTheDraftBeforeClosingTheDialog = meta.story({
  play: async ({ args, canvas }) => {
    const { onDialogEscape, stop } = listenForDialogEscape()

    try {
      const field = canvas.getByRole('textbox', { name: 'Título' })

      await userEvent.clear(field)
      await userEvent.type(field, 'Rascunho descartado')
      await userEvent.keyboard('{Escape}')

      await expect(field).toHaveValue('Contrato')
      await expect(onDialogEscape).not.toHaveBeenCalled()

      await userEvent.click(field)
      await userEvent.keyboard('{Escape}')

      await expect(onDialogEscape).toHaveBeenCalledOnce()
      await expect(args.onCommit).not.toHaveBeenCalled()
    } finally {
      stop()
    }
  },
})

export const EscapeClosesTheDialogAfterTheEmptyValueClears = meta.story({
  args: untitled,
  play: async ({ args, canvas }) => {
    const { onDialogEscape, stop } = listenForDialogEscape()

    try {
      const field = canvas.getByRole('textbox', { name: 'Título' })

      await userEvent.click(field)
      await expect(field).toHaveValue('')
      await userEvent.keyboard('{Escape}')

      await expect(onDialogEscape).toHaveBeenCalledOnce()
      await expect(args.onCommit).not.toHaveBeenCalled()
    } finally {
      stop()
    }
  },
})
