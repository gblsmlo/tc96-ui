import { InputGroup } from '@tc96/primitives/input-group'
import preview from '../../../.storybook/preview'
import { InputGroupCanvas, SearchGroup } from './input-group-fixtures.tsx'

const meta = preview.meta({
  title: 'Primitives/InputGroup/Sizes',
  component: InputGroup,
  tags: ['!autodocs'],
  decorators: [InputGroupCanvas],
  render: (args) => <SearchGroup {...args} />,
})

export const InputSmall = meta.story({
  render: (args) => <SearchGroup {...args} inputSize="sm" />,
})

export const InputLarge = meta.story({
  render: (args) => <SearchGroup {...args} inputSize="lg" />,
})
