import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
  InputGroupText,
  InputGroupTextarea,
} from '@tc96/primitives/input-group'
import preview from '../../../.storybook/preview'
import { InputGroupCanvas, SearchGroup } from './input-group-fixtures.tsx'

const meta = preview.meta({
  title: 'Primitives/InputGroup',
  component: InputGroup,
  subcomponents: {
    InputGroupAddon,
    InputGroupInput,
    InputGroupText,
    InputGroupTextarea,
  },
  tags: ['autodocs'],
  decorators: [InputGroupCanvas],
  render: (args) => <SearchGroup {...args} />,
})

export const Default = meta.story()
