import { Sidebar } from '@tc96/primitives/sidebar'
import preview from '../../../.storybook/preview'
import { ComposedSidebar, ProjectGroup } from './sidebar-fixtures.tsx'

const meta = preview.meta({
  title: 'Primitives/Sidebar/Sizes',
  component: Sidebar,
  tags: ['!autodocs'],
  parameters: { layout: 'fullscreen' },
  render: (args) => <ComposedSidebar {...args} />,
})

export const MenuButtonSmall = meta.story({
  render: (args) => (
    <ComposedSidebar {...args} body={<ProjectGroup buttonSize="sm" />} />
  ),
})

export const MenuButtonLarge = meta.story({
  render: (args) => (
    <ComposedSidebar {...args} body={<ProjectGroup buttonSize="lg" />} />
  ),
})

export const SubButtonSmall = meta.story({
  render: (args) => (
    <ComposedSidebar {...args} body={<ProjectGroup submenu subSize="sm" />} />
  ),
})
