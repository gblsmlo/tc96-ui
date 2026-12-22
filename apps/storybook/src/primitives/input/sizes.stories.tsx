import { Input } from '@tc96/primitives/input'
import { fn } from 'storybook/test'
import preview from '../../../.storybook/preview'
import {
  InputColumn,
  InputSizeColumn,
  LabeledInput,
} from './input-fixtures.tsx'

const meta = preview.meta({
  title: 'Primitives/Input/Sizes',
  component: Input,
  tags: ['!autodocs'],
  decorators: [InputColumn],
  args: { onValueChange: fn() },
  render: (args) => <LabeledInput {...args} />,
})

export const All = meta.story({
  tags: ['!test', '!manifest'],
  render: (args) => <InputSizeColumn {...args} />,
})

export const Small = meta.story({ args: { size: 'sm' } })

export const Large = meta.story({ args: { size: 'lg' } })
