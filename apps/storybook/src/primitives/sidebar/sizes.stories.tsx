import type { Meta, StoryObj } from '@storybook/react-vite'
import { Sidebar } from '@tc96/primitives/sidebar'
import { ComposedSidebar, desktop, renderSidebar } from './sidebar-fixtures.tsx'

const meta = {
  component: Sidebar,
  globals: desktop,
  parameters: { layout: 'fullscreen' },
  render: renderSidebar,
  tags: ['!autodocs'],
  title: 'Primitives/Sidebar/Sizes',
} satisfies Meta<typeof Sidebar>

export default meta

type Story = StoryObj<typeof meta>

export const Small: Story = {
  render: (args) => <ComposedSidebar {...args} itemSize="sm" />,
}

export const Large: Story = {
  render: (args) => <ComposedSidebar {...args} itemSize="lg" />,
}

export const SubItemSmall: Story = {
  render: (args) => (
    <ComposedSidebar {...args} arrangement="nested" subItemSize="sm" />
  ),
}
