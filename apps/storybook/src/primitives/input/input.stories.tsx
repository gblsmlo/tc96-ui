import type { Meta, StoryObj } from '@storybook/react-vite'
import { Field, FieldError, FieldLabel } from '@tc96/primitives/field'
import { Input } from '@tc96/primitives/input'
import { expect } from 'storybook/test'

const sizes = ['sm', 'default', 'lg'] as const
const types = ['text', 'search', 'file'] as const

const meta = {
  title: 'Primitives/Input',
  component: Input,
  decorators: [
    (Story) => (
      <div className="flex w-64 flex-col gap-3">
        <Story />
      </div>
    ),
  ],
  argTypes: {
    size: { control: 'select', options: sizes },
    type: { control: 'select', options: types },
  },
  parameters: {
    controls: {
      include: [
        'size',
        'type',
        'disabled',
        'aria-invalid',
        'unstyled',
        'nativeInput',
      ],
    },
    docs: {
      description: {
        component:
          'A single-line text field. Always pair it with a visible label. For several lines of text, use a textarea.',
      },
    },
  },
} satisfies Meta<typeof Input>

export default meta

type Story = StoryObj<typeof meta>

export const Playground: Story = {
  render: (args) => (
    <Field>
      <FieldLabel>Email</FieldLabel>
      <Input {...args} />
    </Field>
  ),
  play: async ({ canvas, userEvent }) => {
    const input = canvas.getByLabelText('Email')
    await userEvent.type(input, 'ana@example.com')
    await expect(input).toHaveValue('ana@example.com')
  },
}

export const Sizes: Story = {
  render: (args) => (
    <>
      {sizes.map((size) => (
        <Field key={size}>
          <FieldLabel>{size}</FieldLabel>
          <Input {...args} size={size} />
        </Field>
      ))}
    </>
  ),
}

export const Types: Story = {
  render: (args) => (
    <>
      {types.map((type) => (
        <Field key={type}>
          <FieldLabel>{type}</FieldLabel>
          <Input {...args} type={type} />
        </Field>
      ))}
    </>
  ),
}

export const States: Story = {
  render: (args) => (
    <>
      <Field>
        <FieldLabel>Default</FieldLabel>
        <Input {...args} />
      </Field>
      <Field disabled>
        <FieldLabel>Disabled</FieldLabel>
        <Input {...args} />
      </Field>
      <Field invalid>
        <FieldLabel>Invalid</FieldLabel>
        <Input {...args} aria-invalid="true" />
        <FieldError match>Enter a valid email.</FieldError>
      </Field>
      <Field>
        <FieldLabel>Unstyled</FieldLabel>
        <Input {...args} unstyled />
      </Field>
    </>
  ),
  play: async ({ canvas, userEvent, step }) => {
    const enabled = canvas.getByLabelText('Default')
    const disabled = canvas.getByLabelText('Disabled')

    await step(
      'Tab focuses the enabled input and skips the disabled one',
      async () => {
        await userEvent.tab()
        await expect(enabled).toHaveFocus()
        await userEvent.tab()
        await expect(disabled).not.toHaveFocus()
      },
    )

    await step('A disabled input ignores typing', async () => {
      await userEvent.type(disabled, 'ana')
      await expect(disabled).toHaveValue('')
    })
    ;(document.activeElement as HTMLElement | null)?.blur()
  },
}

export const LongText: Story = {
  args: {
    defaultValue: 'A value that is much longer than the field it is written in',
  },
  decorators: [
    (Story) => (
      <div className="w-40">
        <Story />
      </div>
    ),
  ],
  render: (args) => (
    <Field>
      <FieldLabel>Description</FieldLabel>
      <Input {...args} />
    </Field>
  ),
}
