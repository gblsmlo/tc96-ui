import { Select } from '@tc96/primitives/select'
import { fn } from 'storybook/test'
import preview from '../../../.storybook/preview'
import {
  ComposedSelect,
  SelectCanvas,
  type SelectStoryArgs,
  selectArgs,
} from './select-fixtures.tsx'

const meta = preview.type<{ args: SelectStoryArgs }>().meta({
  title: 'Primitives/Select/Sizes',
  component: Select,
  tags: ['!autodocs'],
  decorators: [SelectCanvas],
  args: { ...selectArgs, onOpenChange: fn(), onValueChange: fn() },
  render: (args) => <ComposedSelect {...args} />,
})

export const Small = meta.story({ args: { size: 'sm' } })

export const Large = meta.story({ args: { size: 'lg' } })
