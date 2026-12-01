import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  Editable,
  EditableArea,
  EditableCancel,
  EditableField,
  EditableInput,
  EditableLabel,
  EditablePreview,
  EditableSubmit,
  EditableToolbar,
  EditableTrigger,
} from '@tc96/ui/patterns'
import { expect, fn, userEvent, waitFor, within } from 'storybook/test'
import { EditableCanvas } from './editable-canvas.tsx'
import { editableControlArgs } from './editable-controls.ts'
import {
  ComposedEditable,
  type ComposedEditableProps,
} from './editable-layouts.tsx'

const meta = {
  args: {
    ...editableControlArgs,
    onCancel: fn(),
    onEdit: fn(),
    onEditingChange: fn(),
    onSubmit: fn(),
    onValueChange: fn(),
  },
  argTypes: {
    fieldProps: { control: false },
    onCancel: { control: false },
    onEdit: { control: false },
    onEditingChange: { control: false },
    onSubmit: { control: false },
    onValueChange: { control: false },
  },
  component: Editable,
  decorators: [EditableCanvas],
  parameters: { layout: 'centered' },
  render: (args) => <ComposedEditable {...args} />,
  subcomponents: {
    EditableArea,
    EditableCancel,
    EditableField,
    EditableInput,
    EditableLabel,
    EditablePreview,
    EditableSubmit,
    EditableToolbar,
    EditableTrigger,
  },
  title: 'Patterns/Editable',
} satisfies Meta<ComposedEditableProps>

export default meta

type Story = StoryObj<ComposedEditableProps>

export const Default: Story = {}

export const Empty: Story = {
  args: { value: '' },
}

export const Editing: Story = {
  args: { editing: true },
}

export const Required: Story = {
  args: { required: true },
}

export const ReadOnly: Story = {
  args: { readOnly: true },
}

export const Disabled: Story = {
  args: { disabled: true },
}

export const WithoutTrigger: Story = {
  args: { trigger: false },
}

export const WithoutToolbar: Story = {
  args: { editing: true, toolbar: false },
}

export const Autosize: Story = {
  render: () => (
    <Editable
      autosize
      defaultValue="signed-contract-v2.pdf"
      triggerMode="dblclick"
    >
      <EditableLabel className="sr-only">File name</EditableLabel>
      <EditableArea>
        <EditablePreview />
        <EditableInput />
      </EditableArea>
    </Editable>
  ),
}

export const Field: Story = {
  args: { field: true },
}

export const MultilineField: Story = {
  args: {
    field: true,
    multiline: true,
    value:
      'A field that keeps a longer text, wrapping onto as many lines as the text needs instead of scrolling sideways.',
  },
}

export const FieldEmptyValue: Story = {
  render: () => (
    <Editable defaultValue="Untitled document" placeholder="Untitled document">
      <EditableField
        aria-label="Document title"
        className="font-semibold text-2xl"
        emptyValue="Untitled document"
      />
    </Editable>
  ),
}

const startEditing = async (canvasElement: HTMLElement) => {
  const canvas = within(canvasElement)

  await userEvent.click(
    canvas.getByRole('button', { name: 'Quarterly report' }),
  )
  const input = canvas.getByRole('textbox', { name: 'Title' })
  await waitFor(() => expect(input).toHaveFocus())
  return input
}

const fieldOf = (canvasElement: HTMLElement) =>
  within(canvasElement).getByRole<HTMLInputElement>('textbox', {
    name: 'Title',
  })

const blurAll = (canvasElement: HTMLElement) =>
  userEvent.click(canvasElement.ownerDocument.body)

const listenOnDocument = (canvasElement: HTMLElement) => {
  const onDocumentKeyDown = fn()
  canvasElement.ownerDocument.addEventListener('keydown', onDocumentKeyDown)
  return {
    onDocumentKeyDown,
    remove: () =>
      canvasElement.ownerDocument.removeEventListener(
        'keydown',
        onDocumentKeyDown,
      ),
  }
}

const colorOf = (canvasElement: HTMLElement, className: string) => {
  const probe = canvasElement.ownerDocument.createElement('span')
  probe.className = className
  canvasElement.append(probe)
  const { color } = getComputedStyle(probe)
  probe.remove()
  return color
}

export const PartsMountByState: Story = {
  tags: ['!dev', '!autodocs'],
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)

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
  tags: ['!dev', '!autodocs'],
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement)

    await startEditing(canvasElement)
    await userEvent.paste('Beta')
    await userEvent.keyboard('{Enter}')

    await expect(args.onSubmit).toHaveBeenCalledOnce()
    await expect(args.onSubmit).toHaveBeenLastCalledWith('Beta')
    await expect(canvas.getByRole('button', { name: 'Beta' })).toBeVisible()
    await expect(canvas.queryByRole('textbox')).toBeNull()
  },
}

export const EnterOnPreviewStartsEditing: Story = {
  tags: ['!dev', '!autodocs'],
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement)

    await userEvent.tab()
    await expect(
      canvas.getByRole('button', { name: 'Quarterly report' }),
    ).toHaveFocus()
    await userEvent.keyboard('{Enter}')

    const input = canvas.getByRole('textbox', { name: 'Title' })
    await waitFor(() => expect(input).toHaveFocus())
    await expect(input).toHaveValue('Quarterly report')
    await expect(args.onEdit).toHaveBeenCalledOnce()
  },
}

export const DoubleClickModeIgnoresSingleClick: Story = {
  tags: ['!dev', '!autodocs'],
  args: { triggerMode: 'dblclick' },
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement)
    const preview = canvas.getByRole('button', { name: 'Quarterly report' })

    await userEvent.click(preview)
    await expect(args.onEdit).not.toHaveBeenCalled()

    await userEvent.dblClick(preview)
    await expect(args.onEdit).toHaveBeenCalledOnce()
    await expect(canvas.getByRole('textbox', { name: 'Title' })).toBeVisible()
  },
}

export const TriggerStartsWithCurrentValue: Story = {
  tags: ['!dev', '!autodocs'],
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)

    await userEvent.click(canvas.getByRole('button', { name: 'Edit' }))

    await expect(canvas.getByRole('textbox', { name: 'Title' })).toHaveValue(
      'Quarterly report',
    )
  },
}

export const CancelsWithEscape: Story = {
  tags: ['!dev', '!autodocs'],
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement)

    await startEditing(canvasElement)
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
  tags: ['!dev', '!autodocs'],
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement)

    await startEditing(canvasElement)
    await userEvent.paste('Blurred')
    await blurAll(canvasElement)

    await expect(args.onSubmit).toHaveBeenCalledOnce()
    await expect(args.onSubmit).toHaveBeenLastCalledWith('Blurred')
    await expect(canvas.getByRole('button', { name: 'Blurred' })).toBeVisible()
  },
}

export const SaveButtonSubmits: Story = {
  tags: ['!dev', '!autodocs'],
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement)

    await startEditing(canvasElement)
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
  tags: ['!dev', '!autodocs'],
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement)

    await startEditing(canvasElement)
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

export const RequiredMarkerUsesDestructiveForeground: Story = {
  tags: ['!dev', '!autodocs'],
  args: { required: true },
  play: async ({ canvasElement }) => {
    const label = within(canvasElement).getByText('Title')
    const marker = getComputedStyle(label, '::after')
    const foreground = colorOf(canvasElement, 'text-destructive-foreground')
    const destructive = colorOf(canvasElement, 'text-destructive')

    await expect(label).toHaveAttribute('data-required')
    await expect(marker.content).toBe('"*"')
    await expect(foreground).not.toBe(destructive)
    await expect(marker.color).toBe(foreground)
  },
}

export const DisabledPreventsEditing: Story = {
  tags: ['!dev', '!autodocs'],
  args: { disabled: true },
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement)
    const preview = canvas.getByRole('button', { name: 'Quarterly report' })

    await userEvent.click(preview)

    await expect(args.onEdit).not.toHaveBeenCalled()
    await expect(canvas.queryByRole('textbox')).toBeNull()
    await expect(preview).toHaveAttribute('data-disabled', '')
    await expect(preview).toHaveAttribute('aria-disabled', 'true')
    await expect(preview).not.toHaveAttribute('tabindex')
  },
}

export const ExposesValueToNativeForms: Story = {
  tags: ['!dev', '!autodocs'],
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
  tags: ['!dev', '!autodocs'],
  args: { field: true },
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement)

    await expect(fieldOf(canvasElement)).toHaveValue('Quarterly report')
    await expect(canvas.queryByRole('button')).toBeNull()

    await userEvent.click(fieldOf(canvasElement))
    await expect(fieldOf(canvasElement)).toHaveAttribute('data-editing')

    await blurAll(canvasElement)
    await expect(fieldOf(canvasElement)).not.toHaveAttribute('data-editing')
    await expect(args.onEditingChange).toHaveBeenCalledTimes(2)
    await expect(args.onEditingChange).toHaveBeenNthCalledWith(1, true)
    await expect(args.onEditingChange).toHaveBeenNthCalledWith(2, false)
  },
}

export const FieldSubmitsOnBlurOnlyWhenChanged: Story = {
  tags: ['!dev', '!autodocs'],
  args: { field: true },
  play: async ({ args, canvasElement }) => {
    await userEvent.click(fieldOf(canvasElement))
    await blurAll(canvasElement)
    await expect(args.onSubmit).not.toHaveBeenCalled()

    await userEvent.click(fieldOf(canvasElement))
    await userEvent.clear(fieldOf(canvasElement))
    await userEvent.type(fieldOf(canvasElement), 'Beta')
    await blurAll(canvasElement)
    await expect(args.onSubmit).toHaveBeenCalledOnce()
    await expect(args.onSubmit).toHaveBeenLastCalledWith('Beta')
  },
}

export const SingleLineFieldSubmitsOnceOnEnter: Story = {
  tags: ['!dev', '!autodocs'],
  args: { field: true },
  play: async ({ args, canvasElement }) => {
    await userEvent.click(fieldOf(canvasElement))
    await userEvent.clear(fieldOf(canvasElement))
    await userEvent.type(fieldOf(canvasElement), 'Beta')
    await userEvent.keyboard('{Enter}')

    await expect(args.onSubmit).toHaveBeenCalledOnce()
    await expect(args.onSubmit).toHaveBeenLastCalledWith('Beta')
    await expect(fieldOf(canvasElement)).not.toHaveFocus()
  },
}

export const MultilineFieldLeavesEnterToTheField: Story = {
  tags: ['!dev', '!autodocs'],
  args: { field: true, multiline: true },
  play: async ({ args, canvasElement }) => {
    await expect(fieldOf(canvasElement).tagName).toBe('TEXTAREA')

    await userEvent.click(fieldOf(canvasElement))
    await userEvent.clear(fieldOf(canvasElement))
    await userEvent.type(fieldOf(canvasElement), 'Beta')
    await userEvent.keyboard('{Enter}')

    await expect(args.onSubmit).not.toHaveBeenCalled()
    await expect(fieldOf(canvasElement)).toHaveAttribute('data-editing')
    await expect(fieldOf(canvasElement)).toHaveValue('Beta\n')
  },
}

export const FieldEscapeRestoresAndKeepsEventFromPage: Story = {
  tags: ['!dev', '!autodocs'],
  args: { field: true },
  play: async ({ args, canvasElement }) => {
    const page = listenOnDocument(canvasElement)
    try {
      await userEvent.click(fieldOf(canvasElement))
      await userEvent.clear(fieldOf(canvasElement))
      await userEvent.type(fieldOf(canvasElement), 'Draft')
      page.onDocumentKeyDown.mockClear()
      await userEvent.keyboard('{Escape}')

      await expect(fieldOf(canvasElement)).toHaveValue('Quarterly report')
      await expect(args.onCancel).toHaveBeenCalledOnce()
      await expect(args.onSubmit).not.toHaveBeenCalled()
      await expect(page.onDocumentKeyDown).not.toHaveBeenCalled()

      await userEvent.type(fieldOf(canvasElement), '{Escape}')

      await expect(page.onDocumentKeyDown).toHaveBeenCalledOnce()
    } finally {
      page.remove()
    }
  },
}

export const FieldEmptyValueClearsOnFocusWithoutChange: Story = {
  tags: ['!dev', '!autodocs'],
  args: {
    field: true,
    fieldProps: { emptyValue: 'Untitled' },
    value: 'Untitled',
  },
  play: async ({ args, canvasElement }) => {
    const page = listenOnDocument(canvasElement)
    try {
      await userEvent.click(fieldOf(canvasElement))
      await expect(fieldOf(canvasElement)).toHaveValue('')

      await userEvent.keyboard('{Escape}')
      await expect(page.onDocumentKeyDown).toHaveBeenCalledOnce()

      await blurAll(canvasElement)
      await expect(fieldOf(canvasElement)).toHaveValue('Untitled')
      await expect(args.onSubmit).not.toHaveBeenCalled()
    } finally {
      page.remove()
    }
  },
}

export const ReadOnlyFieldRendersText: Story = {
  tags: ['!dev', '!autodocs'],
  args: {
    field: true,
    fieldProps: { 'aria-label': 'Title', className: 'text-sm' },
    placeholder: 'No title',
    readOnly: true,
    value: '',
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)

    await expect(canvas.queryByRole('textbox')).toBeNull()
    const text = canvas.getByText('No title')
    await expect(text.tagName).toBe('SPAN')
    await expect(text).toHaveAttribute('data-slot', 'editable-field')
    await expect(text).toHaveAttribute('data-readonly', '')
    await expect(text.className).toBe('text-sm')
  },
}

export const FieldNamedByAriaLabelWithoutMissingLabel: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => (
    <Editable defaultValue="Alpha">
      <EditableField aria-label="Name" />
    </Editable>
  ),
  play: async ({ canvasElement }) => {
    const input = within(canvasElement).getByRole('textbox', { name: 'Name' })

    await expect(input).not.toHaveAttribute('aria-labelledby')
  },
}
