import { ToggleGroup } from '@tc96/primitives/toggle-group'
import { fn } from 'storybook/test'
import preview from '../../../.storybook/preview'
import {
  ComposedToggleGroup,
  toggleGroupArgs,
} from './toggle-group-fixtures.tsx'

const meta = preview.meta({
  title: 'Primitives/ToggleGroup/States',
  component: ToggleGroup,
  tags: ['!autodocs'],
  args: { ...toggleGroupArgs, onValueChange: fn() },
  render: (args) => <ComposedToggleGroup {...args} />,
})

/** No option can be changed; the user cannot focus or press any item. */
export const Disabled = meta.story({ args: { disabled: true } })

/** One option is not available; the user can still choose the others. */
export const DisabledItem = meta.story({
  render: (args) => <ComposedToggleGroup {...args} disabledItem />,
})
