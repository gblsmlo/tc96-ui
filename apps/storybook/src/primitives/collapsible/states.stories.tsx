import { Collapsible } from '@tc96/primitives/collapsible'
import { fn } from 'storybook/test'
import preview from '../../../.storybook/preview'
import { CollapsibleCanvas, Details } from './collapsible-fixtures.tsx'

const meta = preview.meta({
  title: 'Primitives/Collapsible/States',
  component: Collapsible,
  tags: ['!autodocs'],
  decorators: [CollapsibleCanvas],
  args: { onOpenChange: fn() },
  render: (args) => <Details {...args} />,
})

/** The panel is shown; the user presses the trigger to hide it. */
export const Open = meta.story({ args: { defaultOpen: true } })

/** The panel cannot be opened; the trigger can still be focused. */
export const Disabled = meta.story({ args: { disabled: true } })
