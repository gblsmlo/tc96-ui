import { CheckboxGroup } from '@tc96/primitives/checkbox-group'
import { fn } from 'storybook/test'
import preview from '../../../.storybook/preview'
import {
  checkboxGroupArgs,
  ComposedCheckboxGroup,
} from './checkbox-group-fixtures.tsx'

const meta = preview.meta({
  title: 'Primitives/CheckboxGroup/States',
  component: CheckboxGroup,
  tags: ['!autodocs'],
  args: { ...checkboxGroupArgs, onValueChange: fn() },
  render: (args) => <ComposedCheckboxGroup {...args} />,
})

/** No option can be changed; the user cannot focus or check any of them. */
export const Disabled = meta.story({ args: { disabled: true } })

/** One option is not available; the user can still change the others. */
export const DisabledItem = meta.story({
  render: (args) => <ComposedCheckboxGroup {...args} disabledItem />,
})
