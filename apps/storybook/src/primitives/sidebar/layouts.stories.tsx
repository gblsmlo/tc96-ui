import type { Meta, StoryObj } from '@storybook/react-vite'
import { Sidebar } from '@tc96/primitives/sidebar'
import { ComposedSidebar, desktop, renderSidebar } from './sidebar-fixtures.tsx'

const meta = {
  component: Sidebar,
  globals: desktop,
  parameters: { layout: 'fullscreen' },
  render: renderSidebar,
  tags: ['!autodocs'],
  title: 'Primitives/Sidebar/Layouts',
} satisfies Meta<typeof Sidebar>

export default meta

type Story = StoryObj<typeof meta>

export const NestedItems: Story = {
  parameters: {
    docs: {
      description: {
        story:
          'Sub-items sit under their parent item, indented behind a left border. Choose it when an item has a few children that share its page.',
      },
    },
  },
  render: (args) => <ComposedSidebar {...args} arrangement="nested" />,
}

export const StackedGroups: Story = {
  parameters: {
    docs: {
      description: {
        story:
          'Two labelled groups, divided by a separator. Choose it when the navigation has sections that do not belong to the same list.',
      },
    },
  },
  render: (args) => <ComposedSidebar {...args} arrangement="stacked" />,
}

export const SearchInHeader: Story = {
  parameters: {
    docs: {
      description: {
        story:
          'A labelled search input takes the place of the workspace button in the header. Choose it when the list is long enough to need filtering.',
      },
    },
  },
  render: (args) => <ComposedSidebar {...args} arrangement="search" />,
}

export const PanelOnRight: Story = {
  args: { side: 'right' },
  parameters: {
    docs: {
      description: {
        story:
          'The sidebar sits on the right edge and the page on its left. Choose it for a panel that supports the page rather than navigates it.',
      },
    },
  },
}
