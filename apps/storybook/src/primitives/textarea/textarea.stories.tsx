import type { Meta, StoryObj } from '@storybook/react-vite'
import { Button } from '@tc96/primitives/button'
import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
} from '@tc96/primitives/field'
import { Form } from '@tc96/primitives/form'
import { Label } from '@tc96/primitives/label'
import { Textarea } from '@tc96/primitives/textarea'
import { useId } from 'react'
import { expect, fn, userEvent, waitFor, within } from 'storybook/test'

const sizes = ['sm', 'default', 'lg'] as const

const onSubmit = fn()

const SupportForm = () => (
  <Form
    className="flex w-full flex-col gap-4"
    onSubmit={(event) => {
      event.preventDefault()
      onSubmit(new FormData(event.currentTarget).get('message'))
    }}
  >
    <Field name="message">
      <FieldLabel>Message</FieldLabel>
      <Textarea placeholder="Tell us what went wrong" required />
      <FieldError>Please describe the problem.</FieldError>
    </Field>
    <Button type="submit">Send message</Button>
  </Form>
)

const LabeledTextarea = () => {
  const id = useId()
  return (
    <div className="flex flex-col items-start gap-2">
      <Label htmlFor={id}>Label text</Label>
      <Textarea id={id} />
    </div>
  )
}

const meta = {
  args: { 'aria-label': 'Message', placeholder: 'Type your message here' },
  beforeEach: () => {
    onSubmit.mockClear()
  },
  component: Textarea,
  decorators: [
    (Story) => (
      <div className="w-80 max-w-full">
        <Story />
      </div>
    ),
  ],
  parameters: { layout: 'centered' },
  title: 'Primitives/Textarea',
} satisfies Meta<typeof Textarea>

export default meta

type Story = StoryObj<typeof meta>

const controlOf = (textarea: HTMLElement) =>
  textarea.closest('[data-slot="textarea-control"]')

const heightOf = (element: HTMLElement) =>
  Number.parseFloat(getComputedStyle(element).height)

export const Default: Story = {
  play: async ({ canvasElement }) => {
    const textarea = within(canvasElement).getByRole('textbox', {
      name: 'Message',
    })
    const emptyHeight = heightOf(textarea)
    await userEvent.type(textarea, 'One{Enter}Two{Enter}Three{Enter}Four')
    await waitFor(() => expect(heightOf(textarea)).toBeGreaterThan(emptyHeight))
    await userEvent.clear(textarea)
    await waitFor(() => expect(heightOf(textarea)).toBe(emptyHeight))
  },
}

export const Small: Story = { args: { size: 'sm' } }

export const Large: Story = { args: { size: 'lg' } }

export const Disabled: Story = {
  args: { disabled: true },
  play: async ({ canvasElement }) => {
    const textarea = within(canvasElement).getByRole('textbox')
    await expect(textarea).toBeDisabled()
    await expect(textarea).toHaveAttribute('data-disabled')
  },
}

export const Invalid: Story = { args: { 'aria-invalid': true } }

export const Unstyled: Story = {
  args: { unstyled: true },
  play: async ({ canvasElement }) => {
    const textarea = within(canvasElement).getByRole('textbox')
    await expect(controlOf(textarea)).not.toHaveAttribute('class')
    await expect(textarea.className).not.toBe('')
  },
}

export const WithLabel: Story = {
  args: { 'aria-label': undefined },
  render: () => <LabeledTextarea />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const textarea = canvas.getByRole('textbox', { name: 'Label text' })
    await userEvent.click(canvas.getByText('Label text'))
    await expect(textarea).toHaveFocus()
  },
}

export const InField: Story = {
  args: { 'aria-label': undefined },
  render: () => (
    <Field name="value">
      <FieldLabel>Label text</FieldLabel>
      <Textarea />
      <FieldDescription>Describe what the field is for.</FieldDescription>
    </Field>
  ),
  play: async ({ canvasElement }) => {
    await expect(
      within(canvasElement).getByRole('textbox', { name: 'Label text' }),
    ).toHaveAccessibleDescription('Describe what the field is for.')
  },
}

export const WithButton: Story = {
  render: (args) => (
    <div className="flex flex-col items-end gap-2">
      <Textarea {...args} />
      <Button type="button">Send</Button>
    </div>
  ),
}

export const InForm: Story = {
  args: { 'aria-label': undefined },
  render: () => <SupportForm />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const textarea = canvas.getByRole('textbox', { name: 'Message' })
    await expect(textarea).not.toHaveAttribute('aria-invalid')
    await expect(textarea).not.toHaveAttribute('data-invalid')
    await userEvent.click(canvas.getByRole('button', { name: 'Send message' }))
    await expect(
      await canvas.findByText('Please describe the problem.'),
    ).toBeVisible()
    await expect(onSubmit).not.toHaveBeenCalled()
    await waitFor(() =>
      expect(textarea).toHaveAttribute('aria-invalid', 'true'),
    )
    await expect(textarea).toHaveAttribute('data-invalid')
  },
}

export const EnterAddsLineInForm: Story = {
  args: { 'aria-label': undefined },
  render: () => <SupportForm />,
  tags: ['!dev', '!autodocs'],
  play: async ({ canvasElement }) => {
    const textarea = within(canvasElement).getByRole('textbox', {
      name: 'Message',
    })
    await userEvent.type(textarea, 'First line{Enter}Second line{Enter}')
    await expect(textarea).toHaveValue('First line\nSecond line\n')
    await expect(textarea).not.toHaveAttribute('data-valid')
    await expect(textarea).not.toHaveAttribute('data-invalid')
    await expect(onSubmit).not.toHaveBeenCalled()
  },
}

export const SubmitsValueWithForm: Story = {
  args: { 'aria-label': undefined },
  render: () => <SupportForm />,
  tags: ['!dev', '!autodocs'],
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await userEvent.type(
      canvas.getByRole('textbox', { name: 'Message' }),
      'The export{Enter}drops the time zone.',
    )
    await userEvent.click(canvas.getByRole('button', { name: 'Send message' }))
    await waitFor(() =>
      expect(onSubmit).toHaveBeenCalledWith('The export\ndrops the time zone.'),
    )
  },
}

export const SizesOrderHeights: Story = {
  render: () => (
    <div className="flex flex-col gap-3">
      {sizes.map((size) => (
        <Textarea aria-label={`${size} textarea`} key={size} size={size} />
      ))}
    </div>
  ),
  tags: ['!dev', '!autodocs'],
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const heights = sizes.map((size) =>
      heightOf(canvas.getByRole('textbox', { name: `${size} textarea` })),
    )
    await expect(heights).toEqual([...heights].sort((a, b) => a - b))
    await expect(new Set(heights).size).toBe(sizes.length)
  },
}

export const RowsKeepContentHeight: Story = {
  render: () => (
    <div className="flex flex-col gap-3">
      <Textarea aria-label="Without rows" />
      <Textarea aria-label="Eight rows" rows={8} />
    </div>
  ),
  tags: ['!dev', '!autodocs'],
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(
      heightOf(canvas.getByRole('textbox', { name: 'Eight rows' })),
    ).toBe(heightOf(canvas.getByRole('textbox', { name: 'Without rows' })))
  },
}

export const NumberSize: Story = {
  render: () => (
    <div className="flex flex-col gap-3">
      <Textarea aria-label="Default size" />
      <Textarea aria-label="Number size" size={4} />
    </div>
  ),
  tags: ['!dev', '!autodocs'],
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const reference = canvas.getByRole('textbox', { name: 'Default size' })
    const textarea = canvas.getByRole('textbox', { name: 'Number size' })
    await expect(controlOf(textarea)).toHaveAttribute('data-size', '4')
    await expect(textarea).not.toHaveAttribute('rows')
    await expect(textarea).not.toHaveAttribute('size')
    await expect(heightOf(textarea)).toBe(heightOf(reference))
  },
}

export const ClassNameOnWrapper: Story = {
  args: { className: 'max-w-48' },
  tags: ['!dev', '!autodocs'],
  play: async ({ canvasElement }) => {
    const textarea = within(canvasElement).getByRole('textbox')
    await expect(controlOf(textarea)).toHaveClass('max-w-48')
    await expect(textarea).not.toHaveClass('max-w-48')
  },
}

export const StyleOnTextarea: Story = {
  args: { style: { minHeight: '160px' } },
  tags: ['!dev', '!autodocs'],
  play: async ({ canvasElement }) => {
    const textarea = within(canvasElement).getByRole('textbox')
    await expect(textarea).toHaveStyle({ minHeight: '160px' })
    await expect(controlOf(textarea)).not.toHaveAttribute('style')
  },
}

export const FieldDisablesTextarea: Story = {
  args: { 'aria-label': undefined },
  render: () => (
    <Field disabled>
      <FieldLabel>Delivery notes</FieldLabel>
      <Textarea />
    </Field>
  ),
  tags: ['!dev', '!autodocs'],
  play: async ({ canvasElement }) => {
    const textarea = within(canvasElement).getByRole('textbox', {
      name: 'Delivery notes',
    })
    await expect(textarea).toBeDisabled()
    await expect(textarea).toHaveAttribute('data-disabled')
  },
}

export const FieldStateAttributes: Story = {
  args: { 'aria-label': undefined },
  render: () => (
    <Field validationMode="onBlur">
      <FieldLabel>Notes</FieldLabel>
      <Textarea />
    </Field>
  ),
  tags: ['!dev', '!autodocs'],
  play: async ({ canvasElement }) => {
    const textarea = within(canvasElement).getByRole('textbox', {
      name: 'Notes',
    })
    await expect(textarea).not.toHaveAttribute('data-focused')
    await expect(textarea).not.toHaveAttribute('data-filled')

    await userEvent.click(textarea)
    await expect(textarea).toHaveAttribute('data-focused')
    await expect(textarea).not.toHaveAttribute('data-dirty')

    await userEvent.type(textarea, 'Call before noon')
    await expect(textarea).toHaveAttribute('data-dirty')
    await expect(textarea).toHaveAttribute('data-filled')
    await expect(textarea).not.toHaveAttribute('data-touched')
    await expect(textarea).not.toHaveAttribute('data-valid')

    await userEvent.tab()
    await expect(textarea).not.toHaveAttribute('data-focused')
    await expect(textarea).toHaveAttribute('data-touched')
    await expect(textarea).toHaveAttribute('data-valid')
  },
}
