import type { Meta, StoryObj } from '@storybook/react-vite'
import { Editable, EditableField } from '@tc96/patterns'
import { expect, fn, waitFor, within } from 'storybook/test'
import {
  ComposedEditable,
  type ComposedEditableProps,
  EditableCanvas,
  editableArgs,
} from './editable-fixtures'

const meta = {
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
} satisfies Meta<ComposedEditableProps>

export default meta

type Story = StoryObj<ComposedEditableProps>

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

export const PartsMountByState: Story = {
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
}

export const SubmitsWithEnter: Story = {
  play: async ({ args, canvas, userEvent }) => {
    await startEditing(canvas, userEvent)
    await userEvent.paste('Beta')
    await userEvent.keyboard('{Enter}')
    await expect(args.onSubmit).toHaveBeenCalledOnce()
    await expect(args.onSubmit).toHaveBeenLastCalledWith('Beta')
    await expect(canvas.getByRole('button', { name: 'Beta' })).toBeVisible()
    await expect(canvas.queryByRole('textbox')).toBeNull()
  },
}

export const EnterOnPreviewStartsEditing: Story = {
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
}

export const DoubleClickModeIgnoresSingleClick: Story = {
  args: { triggerMode: 'dblclick' },
  play: async ({ args, canvas, userEvent }) => {
    const preview = canvas.getByRole('button', { name: 'Quarterly report' })
    await userEvent.click(preview)
    await expect(args.onEdit).not.toHaveBeenCalled()
    await userEvent.dblClick(preview)
    await expect(args.onEdit).toHaveBeenCalledOnce()
    await expect(canvas.getByRole('textbox', { name: 'Title' })).toBeVisible()
  },
}

export const TriggerStartsWithCurrentValue: Story = {
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Edit' }))
    await expect(canvas.getByRole('textbox', { name: 'Title' })).toHaveValue(
      'Quarterly report',
    )
  },
}

export const CancelsWithEscape: Story = {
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
}

export const SubmitsOnBlurOutsideActions: Story = {
  play: async ({ args, canvas, canvasElement, userEvent }) => {
    await startEditing(canvas, userEvent)
    await userEvent.paste('Blurred')
    await userEvent.click(canvasElement.ownerDocument.body)
    await expect(args.onSubmit).toHaveBeenCalledOnce()
    await expect(args.onSubmit).toHaveBeenLastCalledWith('Blurred')
    await expect(canvas.getByRole('button', { name: 'Blurred' })).toBeVisible()
  },
}

export const SaveButtonSubmits: Story = {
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
}

export const CancelButtonRestoresWithoutSubmit: Story = {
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
}

export const DisabledPreventsEditing: Story = {
  args: { disabled: true },
  play: async ({ args, canvas, userEvent }) => {
    const preview = canvas.getByRole('button', { name: 'Quarterly report' })
    await userEvent.click(preview)
    await expect(args.onEdit).not.toHaveBeenCalled()
    await expect(canvas.queryByRole('textbox')).toBeNull()
    await expect(preview).toHaveAttribute('aria-disabled', 'true')
  },
}

export const ExposesValueToNativeForms: Story = {
  args: { name: 'title', value: 'Form value' },
  render: (args) => (
    <form onSubmit={(event) => event.preventDefault()}>
      <ComposedEditable {...args} />
    </form>
  ),
  play: async ({ canvasElement }) => {
    const form = canvasElement.querySelector('form')
    await expect(form ? new FormData(form).get('title') : null).toBe(
      'Form value',
    )
  },
}

export const FieldStaysMountedAndEditsWhileFocused: Story = {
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
}

export const FieldSubmitsOnBlurOnlyWhenChanged: Story = {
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
}

export const SingleLineFieldSubmitsOnceOnEnter: Story = {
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
}

export const MultilineFieldLeavesEnterToTheField: Story = {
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
}

export const FieldEscapeRestoresAndKeepsEventFromPage: Story = {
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
}

export const FieldEmptyValueClearsOnFocusWithoutChange: Story = {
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
}

export const ReadOnlyFieldShowsText: Story = {
  args: {
    field: true,
    placeholder: 'No title',
    readOnly: true,
    value: '',
  },
  play: async ({ canvas }) => {
    await expect(canvas.queryByRole('textbox')).toBeNull()
    await expect(canvas.getByText('No title')).toBeVisible()
  },
}

export const FieldNamedByAriaLabel: Story = {
  render: () => (
    <Editable defaultValue="Alpha">
      <EditableField aria-label="Name" />
    </Editable>
  ),
  play: async ({ canvas }) => {
    const input = canvas.getByRole('textbox', { name: 'Name' })
    await expect(input).not.toHaveAttribute('aria-labelledby')
  },
}
