import { InputGroup } from '@tc96/primitives/input-group'
import preview from '../../../.storybook/preview'
import {
  InputGroupCanvas,
  InvalidSearchGroup,
  SearchGroup,
} from './input-group-fixtures.tsx'

const meta = preview.meta({
  title: 'Primitives/InputGroup/States',
  component: InputGroup,
  tags: ['!autodocs'],
  decorators: [InputGroupCanvas],
  render: (args) => <SearchGroup {...args} />,
})

/** The search is not available yet; the user cannot focus or type in it. */
export const Disabled = meta.story({
  render: (args) => <SearchGroup {...args} disabled />,
})

/** The text was refused; the user edits it. */
export const Invalid = meta.story({
  render: (args) => <InvalidSearchGroup {...args} />,
})
