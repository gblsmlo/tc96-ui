import { Toggle } from '@tc96/primitives/toggle'
import { fn } from 'storybook/test'
import preview from '../../../.storybook/preview'
import { toggleArgs } from './toggle-fixtures.tsx'

const meta = preview.meta({
  title: 'Primitives/Toggle/States',
  component: Toggle,
  tags: ['!autodocs'],
  args: { ...toggleArgs, onPressedChange: fn() },
})

/** The option is on; the user presses again to turn it off. */
export const Pressed = meta.story({ args: { defaultPressed: true } })

/** The option is not available yet; the user cannot focus or press it. */
export const Disabled = meta.story({ args: { disabled: true } })
