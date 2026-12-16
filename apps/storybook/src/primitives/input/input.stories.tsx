import type { Meta, StoryObj } from '@storybook/react-vite'
import { Input } from '@tc96/primitives/input'
import {
  InputColumn,
  inputSizes,
  inputTypes,
  LabeledInput,
} from './input-fixtures.tsx'

const meta = {
  title: 'Primitives/Input',
  component: Input,
  tags: ['autodocs'],
  decorators: [InputColumn],
  render: (args) => <LabeledInput {...args} />,
  argTypes: {
    size: { control: 'select', options: inputSizes },
    type: { control: 'select', options: inputTypes },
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

export const Default: Story = {}
