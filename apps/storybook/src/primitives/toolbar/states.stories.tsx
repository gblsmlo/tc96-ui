import { Toolbar } from '@tc96/primitives/toolbar'
import { fn } from 'storybook/test'
import preview from '../../../.storybook/preview'
import {
  ComposedToolbar,
  toolbarArgs,
  type ActionArgs,
} from './toolbar-fixtures.tsx'

const meta = preview.type<{ args: ActionArgs }>().meta({
  title: 'Primitives/Toolbar/States',
  component: Toolbar,
  tags: ['!autodocs'],
  args: { ...toolbarArgs, onAction: fn() },
  render: (args) => <ComposedToolbar {...args} />,
})

/** No action is available; the user can still move focus across the controls. */
export const Disabled = meta.story({ args: { disabled: true } })

/** One group is not available; the user can still use the other controls. */
export const DisabledGroup = meta.story({
  render: (args) => <ComposedToolbar {...args} disabledGroup />,
})

/** One action is not available; the user can still focus it, not press it. */
export const DisabledItem = meta.story({
  render: (args) => <ComposedToolbar {...args} disabledItem />,
})
