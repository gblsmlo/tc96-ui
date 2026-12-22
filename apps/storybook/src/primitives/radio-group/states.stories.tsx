import { RadioGroup } from '@tc96/primitives/radio-group'
import { fn } from 'storybook/test'
import preview from '../../../.storybook/preview'
import { ComposedRadioGroup, radioGroupArgs } from './radio-group-fixtures.tsx'

const meta = preview.meta({
  title: 'Primitives/RadioGroup/States',
  component: RadioGroup,
  tags: ['!autodocs'],
  args: { ...radioGroupArgs, onValueChange: fn() },
  render: (args) => <ComposedRadioGroup {...args} />,
})

/** Nothing is chosen yet; the user picks any option. */
export const NothingSelected = meta.story({
  args: { defaultValue: undefined },
})

/** The choice was refused; the user picks again. */
export const Invalid = meta.story({
  render: (args) => <ComposedRadioGroup {...args} invalid />,
})

/** One option is not available; the user can still choose the others. */
export const DisabledItem = meta.story({
  render: (args) => <ComposedRadioGroup {...args} disabledItem />,
})

/** The choice is not available; the user cannot change it. */
export const Disabled = meta.story({ args: { disabled: true } })

/** The choice is fixed; the user can move through it but not change it. */
export const ReadOnly = meta.story({ args: { readOnly: true } })
