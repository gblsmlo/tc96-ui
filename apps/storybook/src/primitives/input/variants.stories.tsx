import { Input } from '@tc96/primitives/input'
import { fn } from 'storybook/test'
import preview from '../../../.storybook/preview'
import { InputColumn, LabeledInput } from './input-fixtures.tsx'

const meta = preview.meta({
  title: 'Primitives/Input/Variants',
  component: Input,
  tags: ['!autodocs'],
  decorators: [InputColumn],
  args: { onValueChange: fn() },
  render: (args) => <LabeledInput {...args} />,
})

/** For an input inside another bordered control, such as an input group. */
export const Unstyled = meta.story({ args: { unstyled: true } })
