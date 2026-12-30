import { Editable } from '@tc96/patterns'
import { expect, fn, waitFor, within } from 'storybook/test'
import { EditableCanvas } from './editable-fixtures'
import {
  ComposedEditable,
  type ComposedEditableProps,
  editableArgs,
} from './editable-harness'
import preview from '../../../.storybook/preview'

const meta = preview.type<{ args: ComposedEditableProps }>().meta({
  args: {
    ...editableArgs,
    onCancel: fn(),
    onEdit: fn(),
    onEditingChange: fn(),
    onSubmit: fn(),
    onValueChange: fn(),
  },
  component: Editable,
  decorators: [EditableCanvas],
  render: (args) => <ComposedEditable {...args} />,
  tags: ['!autodocs'],
  title: 'Patterns/Editable/Behaviors',
})

const startEditing = async (
  canvas: ReturnType<typeof within>,
  userEvent: { click: (element: Element) => Promise<void> },
) => {
  await userEvent.click(
    canvas.getByRole('button', { name: 'Quarterly report' }),
  )
  const input = canvas.getByRole('textbox', { name: 'Title' })
  await waitFor(() => expect(input).toHaveFocus())
  return input
}

const fieldOf = (canvas: ReturnType<typeof within>) =>
  canvas.getByRole('textbox', { name: 'Title' }) as HTMLInputElement

export const EditSwapsThePreviewForTheInput = meta.story({
  play: async ({ canvas, userEvent }) => {
    await expect(
      canvas.getByRole('button', { name: 'Quarterly report' }),
    ).toBeVisible()
    await expect(canvas.queryByRole('textbox')).toBeNull()
    await expect(canvas.queryByRole('toolbar')).toBeNull()
    await userEvent.click(canvas.getByRole('button', { name: 'Edit' }))
    const toolbar = canvas.getByRole('toolbar')
    await expect(canvas.getByRole('textbox', { name: 'Title' })).toBeVisible()
    await expect(
      within(toolbar).getByRole('button', { name: 'Save' }),
    ).toBeVisible()
    await expect(
      within(toolbar).getByRole('button', { name: 'Cancel' }),
    ).toBeVisible()
    await expect(
      canvas.queryByRole('button', { name: 'Quarterly report' }),
    ).toBeNull()
    await expect(canvas.queryByRole('button', { name: 'Edit' })).toBeNull()
  },
})

export const SubmitsWithEnter = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    await startEditing(canvas, userEvent)
    await userEvent.paste('Beta')
    await userEvent.keyboard('{Enter}')
    await expect(args.onSubmit).toHaveBeenCalledOnce()
    await expect(args.onSubmit).toHaveBeenLastCalledWith('Beta')
    await expect(canvas.getByRole('button', { name: 'Beta' })).toBeVisible()
    await expect(canvas.queryByRole('textbox')).toBeNull()
  },
})

export const EnterOnPreviewStartsEditing = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.tab()
    await expect(
      canvas.getByRole('button', { name: 'Quarterly report' }),
    ).toHaveFocus()
    await userEvent.keyboard('{Enter}')
    const input = canvas.getByRole('textbox', { name: 'Title' })
    await waitFor(() => expect(input).toHaveFocus())
    await expect(input).toHaveFocus()
    await expect(input).toHaveValue('Quarterly report')
    await expect(args.onEdit).toHaveBeenCalledOnce()
  },
})

export const DoubleClickModeIgnoresSingleClick = meta.story({
  args: { triggerMode: 'dblclick' },
  play: async ({ args, canvas, userEvent }) => {
    const preview = canvas.getByRole('button', { name: 'Quarterly report' })
    await userEvent.click(preview)
    await expect(args.onEdit).not.toHaveBeenCalled()
    await userEvent.dblClick(preview)
    await expect(args.onEdit).toHaveBeenCalledOnce()
    await expect(canvas.getByRole('textbox', { name: 'Title' })).toBeVisible()
  },
})

export const CancelsWithEscape = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    await startEditing(canvas, userEvent)
    await userEvent.paste('Draft')
    await userEvent.keyboard('{Escape}')
    await expect(args.onCancel).toHaveBeenCalledOnce()
    await expect(args.onValueChange).toHaveBeenCalledTimes(2)
    await expect(args.onValueChange).toHaveBeenNthCalledWith(1, 'Draft')
    await expect(args.onValueChange).toHaveBeenNthCalledWith(
      2,
      'Quarterly report',
    )
    await expect(
      canvas.getByRole('button', { name: 'Quarterly report' }),
    ).toBeVisible()
  },
})

export const SubmitsOnBlurOutsideActions = meta.story({
  play: async ({ args, canvas, canvasElement, userEvent }) => {
    await startEditing(canvas, userEvent)
    await userEvent.paste('Blurred')
    await userEvent.click(canvasElement.ownerDocument.body)
    await expect(args.onSubmit).toHaveBeenCalledOnce()
    await expect(args.onSubmit).toHaveBeenLastCalledWith('Blurred')
    await expect(canvas.getByRole('button', { name: 'Blurred' })).toBeVisible()
  },
})

export const SaveButtonSubmits = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    await startEditing(canvas, userEvent)
    await userEvent.paste('Beta')
    await userEvent.tab()
    await expect(canvas.getByRole('button', { name: 'Save' })).toHaveFocus()
    await expect(args.onSubmit).not.toHaveBeenCalled()
    await userEvent.keyboard('{Enter}')
    await expect(args.onSubmit).toHaveBeenCalledOnce()
    await expect(args.onSubmit).toHaveBeenLastCalledWith('Beta')
    await expect(canvas.getByRole('button', { name: 'Beta' })).toBeVisible()
  },
})

export const CancelButtonRestoresWithoutSubmit = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    await startEditing(canvas, userEvent)
    await userEvent.paste('Draft')
    await userEvent.click(canvas.getByRole('button', { name: 'Cancel' }))
    await expect(args.onSubmit).not.toHaveBeenCalled()
    await expect(args.onCancel).toHaveBeenCalledOnce()
    await expect(args.onValueChange).toHaveBeenLastCalledWith(
      'Quarterly report',
    )
    await expect(
      canvas.getByRole('button', { name: 'Quarterly report' }),
    ).toBeVisible()
  },
})

export const AutosizeGrowsWithTheText = meta.story({
  args: { autosize: true, value: 'Report' },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Report' }))
    const input = canvas.getByRole('textbox', { name: 'Title' })
    await waitFor(() => expect(input).toHaveFocus())
    const before = input.getBoundingClientRect().width
    await userEvent.type(input, ' of the third quarter')
    await expect(input.getBoundingClientRect().width).toBeGreaterThan(before)
  },
})

export const DisabledPreventsEditing = meta.story({
  args: { disabled: true },
  play: async ({ args, canvas, userEvent }) => {
    const preview = canvas.getByRole('button', { name: 'Quarterly report' })
    await userEvent.click(preview)
    await expect(args.onEdit).not.toHaveBeenCalled()
    await expect(canvas.queryByRole('textbox')).toBeNull()
    await expect(preview).toHaveAttribute('aria-disabled', 'true')
  },
})

export const FieldStaysMountedAndEditsWhileFocused = meta.story({
  args: { field: true },
  play: async ({ args, canvas, canvasElement, userEvent }) => {
    await expect(fieldOf(canvas)).toHaveValue('Quarterly report')
    await expect(canvas.queryByRole('button')).toBeNull()
    await userEvent.click(fieldOf(canvas))
    await expect(fieldOf(canvas)).toHaveAttribute('data-editing')
    await userEvent.click(canvasElement.ownerDocument.body)
    await expect(fieldOf(canvas)).not.toHaveAttribute('data-editing')
    await expect(args.onEditingChange).toHaveBeenCalledTimes(2)
    await expect(args.onEditingChange).toHaveBeenNthCalledWith(1, true)
    await expect(args.onEditingChange).toHaveBeenNthCalledWith(2, false)
  },
})

export const FieldSubmitsOnBlurOnlyWhenChanged = meta.story({
  args: { field: true },
  play: async ({ args, canvas, canvasElement, userEvent }) => {
    await userEvent.click(fieldOf(canvas))
    await userEvent.click(canvasElement.ownerDocument.body)
    await expect(args.onSubmit).not.toHaveBeenCalled()
    await userEvent.click(fieldOf(canvas))
    await userEvent.clear(fieldOf(canvas))
    await userEvent.type(fieldOf(canvas), 'Beta')
    await userEvent.click(canvasElement.ownerDocument.body)
    await expect(args.onSubmit).toHaveBeenCalledOnce()
    await expect(args.onSubmit).toHaveBeenLastCalledWith('Beta')
  },
})

export const SingleLineFieldSubmitsOnceOnEnter = meta.story({
  args: { field: true },
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(fieldOf(canvas))
    await userEvent.clear(fieldOf(canvas))
    await userEvent.type(fieldOf(canvas), 'Beta')
    await userEvent.keyboard('{Enter}')
    await expect(args.onSubmit).toHaveBeenCalledOnce()
    await expect(args.onSubmit).toHaveBeenLastCalledWith('Beta')
    await expect(fieldOf(canvas)).not.toHaveFocus()
  },
})

export const MultilineFieldLeavesEnterToTheField = meta.story({
  args: { field: true, multiline: true },
  play: async ({ args, canvas, userEvent }) => {
    await expect(fieldOf(canvas).tagName).toBe('TEXTAREA')
    await userEvent.click(fieldOf(canvas))
    await userEvent.clear(fieldOf(canvas))
    await userEvent.type(fieldOf(canvas), 'Beta')
    await userEvent.keyboard('{Enter}')
    await expect(args.onSubmit).not.toHaveBeenCalled()
    await expect(fieldOf(canvas)).toHaveAttribute('data-editing')
    await expect(fieldOf(canvas)).toHaveValue('Beta\n')
  },
})

export const FieldEscapeRestoresAndKeepsEventFromPage = meta.story({
  args: { field: true },
  play: async ({ args, canvas, canvasElement, userEvent }) => {
    const onDocumentKeyDown = fn()
    canvasElement.ownerDocument.addEventListener('keydown', onDocumentKeyDown)
    try {
      await userEvent.click(fieldOf(canvas))
      await userEvent.clear(fieldOf(canvas))
      await userEvent.type(fieldOf(canvas), 'Draft')
      onDocumentKeyDown.mockClear()
      await userEvent.keyboard('{Escape}')
      await expect(fieldOf(canvas)).toHaveValue('Quarterly report')
      await expect(args.onCancel).toHaveBeenCalledOnce()
      await expect(args.onSubmit).not.toHaveBeenCalled()
      await expect(onDocumentKeyDown).not.toHaveBeenCalled()
      await userEvent.type(fieldOf(canvas), '{Escape}')
      await expect(onDocumentKeyDown).toHaveBeenCalledOnce()
    } finally {
      canvasElement.ownerDocument.removeEventListener(
        'keydown',
        onDocumentKeyDown,
      )
    }
  },
})

export const FieldEmptyValueClearsOnFocusWithoutChange = meta.story({
  args: {
    field: true,
    fieldProps: { emptyValue: 'Untitled' },
    value: 'Untitled',
  },
  play: async ({ args, canvas, canvasElement, userEvent }) => {
    const onDocumentKeyDown = fn()
    canvasElement.ownerDocument.addEventListener('keydown', onDocumentKeyDown)
    try {
      await userEvent.click(fieldOf(canvas))
      await expect(fieldOf(canvas)).toHaveValue('')
      await userEvent.keyboard('{Escape}')
      await expect(onDocumentKeyDown).toHaveBeenCalledOnce()
      await userEvent.click(canvasElement.ownerDocument.body)
      await expect(fieldOf(canvas)).toHaveValue('Untitled')
      await expect(args.onSubmit).not.toHaveBeenCalled()
    } finally {
      canvasElement.ownerDocument.removeEventListener(
        'keydown',
        onDocumentKeyDown,
      )
    }
  },
})
