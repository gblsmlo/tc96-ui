import type { Meta, StoryObj } from '@storybook/react-vite'
import { Input } from '@tc96/ui/input'
import { expect } from 'storybook/test'

const sizes = ['sm', 'default', 'lg'] as const
const types = ['text', 'search', 'file'] as const

const meta = {
  title: 'Primitives/Input',
  component: Input,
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
    <div className="grid w-64 gap-1.5">
      <label htmlFor="playground-input">Email</label>
      <Input {...args} id="playground-input" />
    </div>
  ),
  play: async ({ canvas, userEvent }) => {
    const input = canvas.getByLabelText('Email')
    await userEvent.type(input, 'ana@example.com')
    await expect(input).toHaveValue('ana@example.com')
  },
}

export const Sizes: Story = {
  render: (args) => (
    <div className="flex w-64 flex-col gap-3">
      {sizes.map((size) => (
        <div className="grid gap-1.5" key={size}>
          <label htmlFor={`size-${size}`}>{size}</label>
          <Input {...args} id={`size-${size}`} size={size} />
        </div>
      ))}
    </div>
  ),
}

export const Types: Story = {
  render: (args) => (
    <div className="flex w-64 flex-col gap-3">
      {types.map((type) => (
        <div className="grid gap-1.5" key={type}>
          <label htmlFor={`type-${type}`}>{type}</label>
          <Input {...args} id={`type-${type}`} type={type} />
        </div>
      ))}
    </div>
  ),
}

export const States: Story = {
  render: (args) => (
    <div className="flex w-64 flex-col gap-3">
      <div className="grid gap-1.5">
        <label htmlFor="states-default">Default</label>
        <Input {...args} id="states-default" />
      </div>
      <div className="grid gap-1.5">
        <label htmlFor="states-disabled">Disabled</label>
        <Input {...args} disabled id="states-disabled" />
      </div>
      <div className="grid gap-1.5">
        <label htmlFor="states-invalid">Invalid</label>
        <Input
          {...args}
          aria-describedby="states-invalid-error"
          aria-invalid="true"
          id="states-invalid"
        />
        <p id="states-invalid-error">Enter a valid email.</p>
      </div>
      <div className="grid gap-1.5">
        <label htmlFor="states-unstyled">Unstyled</label>
        <Input {...args} id="states-unstyled" unstyled />
      </div>
    </div>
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
  render: (args) => (
    <div className="grid gap-1.5" style={{ width: 160 }}>
      <label htmlFor="long-text-input">Description</label>
      <Input {...args} id="long-text-input" />
    </div>
  ),
}
