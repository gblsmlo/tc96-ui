import type { Meta, StoryObj } from '@storybook/react-vite'
import { Collapsible } from '@tc96/primitives/collapsible'
import {
  collapsibleArgs,
  details,
  openArgs,
  resetCallbacks,
  withWidth,
} from './collapsible-fixtures.tsx'

const meta = {
  title: 'Primitives/Collapsible/States',
  component: Collapsible,
  tags: ['!autodocs'],
  args: collapsibleArgs,
  beforeEach: resetCallbacks,
  decorators: [withWidth],
  render: (args) => details(args),
} satisfies Meta<typeof Collapsible>

export default meta

type Story = StoryObj<typeof meta>

export const Open: Story = {
  args: openArgs,
  parameters: {
    docs: {
      description: {
        story:
          'The panel is shown from the first render. The reader can still close it with the trigger.',
      },
    },
  },
}

export const Disabled: Story = {
  args: { disabled: true },
  parameters: {
    docs: {
      description: {
        story:
          'The trigger stays focusable but does not toggle the panel. Explain why next to it when the reason is not obvious.',
      },
    },
  },
}
