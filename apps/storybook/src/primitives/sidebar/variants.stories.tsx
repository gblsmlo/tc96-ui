import type { Meta, StoryObj } from '@storybook/react-vite'
import { Sidebar } from '@tc96/primitives/sidebar'
import { ComposedSidebar, desktop, renderSidebar } from './sidebar-fixtures.tsx'

const meta = {
  component: Sidebar,
  globals: desktop,
  parameters: { layout: 'fullscreen' },
  render: renderSidebar,
  tags: ['!autodocs'],
  title: 'Primitives/Sidebar/Variants',
} satisfies Meta<typeof Sidebar>

export default meta

type Story = StoryObj<typeof meta>

export const Floating: Story = {
  args: { variant: 'floating' },
  parameters: {
    docs: {
      description: {
        story:
          'A rounded, bordered panel with a gap around it instead of a flush edge. Choose it when the page behind it should show on every side.',
      },
    },
  },
}

export const Inset: Story = {
  args: { variant: 'inset' },
  parameters: {
    docs: {
      description: {
        story:
          'The page becomes a rounded card beside a borderless sidebar. Choose it when the sidebar and the page should read as two surfaces.',
      },
    },
  },
}

export const Outline: Story = {
  parameters: {
    docs: {
      description: {
        story:
          'The menu buttons carry a 1px border. Choose it when the items need to read as buttons on a busy background.',
      },
    },
  },
  render: (args) => <ComposedSidebar {...args} itemVariant="outline" />,
}
