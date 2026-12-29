import { Collapsible } from '@tc96/primitives/collapsible'
import { fn } from 'storybook/test'
import preview from '../../../.storybook/preview'
import {
  CollapsibleCanvas,
  Details,
  DetailsInContainers,
  DetailsWithButtonTrigger,
  DetailsWithIconTrigger,
  NestedDetails,
} from './collapsible-fixtures.tsx'

const meta = preview.meta({
  title: 'Primitives/Collapsible/Layouts',
  component: Collapsible,
  tags: ['!autodocs'],
  decorators: [CollapsibleCanvas],
  args: { onOpenChange: fn() },
  render: (args) => <Details {...args} />,
})

/** When the trigger should read as an action of its own. */
export const ButtonTrigger = meta.story({
  render: (args) => <DetailsWithButtonTrigger {...args} />,
})

/** When the section already has a title and only needs a way to open it. */
export const IconTriggerBesideTitle = meta.story({
  render: (args) => <DetailsWithIconTrigger {...args} />,
})

/** When a section holds detail that only some readers need. */
export const NestedPanel = meta.story({
  args: { defaultOpen: true },
  render: (args) => <NestedDetails {...args} />,
})

/** When the panel should collapse only where there is little room: here at 20rem, and not at 36rem. */
export const CollapsedOnlyWhenNarrow = meta.story({
  decorators: [],
  args: { expandedFrom: 'lg' },
  render: (args) => <DetailsInContainers {...args} />,
})
