import type { Meta, StoryObj } from '@storybook/react-vite'
import { Sidebar } from '@tc96/primitives/sidebar'
import {
  ComposedSidebar,
  collapsedToIconsArgs,
  desktop,
  renderCollapsed,
  renderDisabledItem,
  renderSidebar,
} from './sidebar-fixtures.tsx'

const meta = {
  component: Sidebar,
  globals: desktop,
  parameters: { layout: 'fullscreen' },
  render: renderSidebar,
  tags: ['!autodocs'],
  title: 'Primitives/Sidebar/States',
} satisfies Meta<typeof Sidebar>

export default meta

type Story = StoryObj<typeof meta>

export const CollapsedToIcons: Story = {
  args: collapsedToIconsArgs,
  parameters: {
    docs: {
      description: {
        story:
          'The sidebar shrinks to a column of icons, and each item shows its label in a tooltip on hover. The trigger and the shortcut still reopen it.',
      },
    },
  },
  render: renderCollapsed,
}

export const CollapsedOffcanvas: Story = {
  parameters: {
    docs: {
      description: {
        story:
          'The sidebar slides out of view and the page takes the full width. The trigger and the shortcut bring it back.',
      },
    },
  },
  render: renderCollapsed,
}

export const DisabledItem: Story = {
  parameters: {
    docs: {
      description: {
        story:
          'An item that is not available yet. It dims and takes no focus or clicks, while its neighbours keep working.',
      },
    },
  },
  render: renderDisabledItem,
}

export const Loading: Story = {
  parameters: {
    docs: {
      description: {
        story:
          'Skeleton items stand in for a list that is still loading. The header, the footer and the trigger stay usable meanwhile.',
      },
    },
  },
  render: (args) => <ComposedSidebar {...args} arrangement="loading" />,
}
