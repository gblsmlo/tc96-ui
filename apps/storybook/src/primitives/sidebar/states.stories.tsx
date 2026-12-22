import { Sidebar } from '@tc96/primitives/sidebar'
import preview from '../../../.storybook/preview'
import {
  ComposedSidebar,
  LoadingGroup,
  ProjectGroup,
} from './sidebar-fixtures.tsx'

const meta = preview.meta({
  title: 'Primitives/Sidebar/States',
  component: Sidebar,
  tags: ['!autodocs'],
  parameters: { layout: 'fullscreen' },
  render: (args) => <ComposedSidebar {...args} />,
})

/** The panel is out of view; the user brings it back with the trigger or Ctrl+B. */
export const Collapsed = meta.story({
  render: (args) => <ComposedSidebar {...args} defaultOpen={false} />,
})

/** Only the icons show; each still works and names itself in a tooltip. */
export const CollapsedToIcons = meta.story({
  render: (args) => (
    <ComposedSidebar {...args} collapsible="icon" defaultOpen={false} />
  ),
})

/** The panel is always there; the user cannot collapse it. */
export const NotCollapsible = meta.story({
  render: (args) => <ComposedSidebar {...args} collapsible="none" />,
})

/** The user sees which page they are on and can still press it. */
export const ActiveMenuButton = meta.story({
  render: (args) => (
    <ComposedSidebar {...args} body={<ProjectGroup activeButton />} />
  ),
})

/** The user sees which sub-page they are on and can still follow it. */
export const ActiveSubButton = meta.story({
  render: (args) => (
    <ComposedSidebar
      {...args}
      body={<ProjectGroup activeSubButton submenu />}
    />
  ),
})

/** The item is not available; the user cannot focus or press it. */
export const DisabledMenuButton = meta.story({
  render: (args) => (
    <ComposedSidebar {...args} body={<ProjectGroup disabledButton />} />
  ),
})

/** The menu is on its way; the user can still use the rest of the sidebar. */
export const Loading = meta.story({
  render: (args) => <ComposedSidebar {...args} body={<LoadingGroup />} />,
})

/** The menu with icons is on its way; the user can still use the rest of the sidebar. */
export const LoadingWithIcons = meta.story({
  render: (args) => (
    <ComposedSidebar {...args} body={<LoadingGroup showIcon />} />
  ),
})
