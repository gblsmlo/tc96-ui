import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  Collapsible,
  CollapsiblePanel,
  CollapsibleTrigger,
} from '@tc96/primitives/collapsible'
import {
  collapsibleArgs,
  details,
  resetCallbacks,
  withWidth,
} from './collapsible-fixtures.tsx'

const meta = {
  title: 'Primitives/Collapsible',
  component: Collapsible,
  subcomponents: { CollapsiblePanel, CollapsibleTrigger },
  args: collapsibleArgs,
  beforeEach: resetCallbacks,
  decorators: [withWidth],
  render: (args) => details(args),
} satisfies Meta<typeof Collapsible>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}
