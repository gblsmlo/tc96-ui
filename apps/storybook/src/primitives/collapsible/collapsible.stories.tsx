import {
  Collapsible,
  CollapsiblePanel,
  CollapsibleTrigger,
} from '@tc96/primitives/collapsible'
import { fn } from 'storybook/test'
import preview from '../../../.storybook/preview'
import { CollapsibleCanvas, Details } from './collapsible-fixtures.tsx'

const meta = preview.meta({
  title: 'Primitives/Collapsible',
  component: Collapsible,
  subcomponents: { CollapsiblePanel, CollapsibleTrigger },
  tags: ['autodocs'],
  decorators: [CollapsibleCanvas],
  args: { onOpenChange: fn() },
  render: (args) => <Details {...args} />,
})

export const Default = meta.story()
