import { Input } from '@tc96/primitives/input'
import { fn } from 'storybook/test'
import preview from '../../../.storybook/preview'
import {
  InputColumn,
  inputSizes,
  inputTypes,
  LabeledInput,
} from './input-fixtures.tsx'

const meta = preview.meta({
  title: 'Primitives/Input',
  component: Input,
  tags: ['autodocs'],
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
  decorators: [InputColumn],
  args: { onValueChange: fn() },
  argTypes: {
    size: { control: 'select', options: inputSizes },
    type: { control: 'select', options: inputTypes },
  },
  render: (args) => <LabeledInput {...args} />,
})

export const Default = meta.story()
