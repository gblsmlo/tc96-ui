import { Sidebar } from '@tc96/primitives/sidebar'
import { SidebarInput, SidebarSeparator } from '@tc96/primitives/sidebar'
import preview from '../../../.storybook/preview'
import {
  ComposedSidebar,
  manyLabels,
  ProjectGroup,
} from './sidebar-fixtures.tsx'

const meta = preview.meta({
  title: 'Primitives/Sidebar/Layouts',
  component: Sidebar,
  tags: ['!autodocs'],
  parameters: { layout: 'fullscreen' },
  render: (args) => <ComposedSidebar {...args} />,
})

/** For an app whose main content should come first, with the panel after it. */
export const PanelOnRight = meta.story({
  args: { side: 'right' },
})

/** When the sidebar needs no brand or switcher at the top. */
export const WithoutHeader = meta.story({
  render: (args) => <ComposedSidebar {...args} withoutHeader />,
})

/** When there is no account menu to keep at the bottom. */
export const WithoutFooter = meta.story({
  render: (args) => <ComposedSidebar {...args} withoutFooter />,
})

/** To filter a long menu from the top of the sidebar. */
export const SearchInHeader = meta.story({
  render: (args) => (
    <ComposedSidebar
      {...args}
      headerExtra={<SidebarInput aria-label="Search projects" type="search" />}
    />
  ),
})

/** For pages that belong under one menu item. */
export const SubmenuUnderItem = meta.story({
  render: (args) => (
    <ComposedSidebar {...args} body={<ProjectGroup submenu />} />
  ),
})

/** To show a count beside a menu item. */
export const BadgeOnItem = meta.story({
  render: (args) => <ComposedSidebar {...args} body={<ProjectGroup badge />} />,
})

/** For a secondary command of one menu item. */
export const ActionOnItem = meta.story({
  render: (args) => (
    <ComposedSidebar {...args} body={<ProjectGroup action />} />
  ),
})

/** For a command of the whole group, such as adding to it. */
export const ActionOnGroup = meta.story({
  render: (args) => (
    <ComposedSidebar {...args} body={<ProjectGroup groupAction />} />
  ),
})

/** To part two groups that would read as one. */
export const SeparatorBetweenGroups = meta.story({
  render: (args) => (
    <ComposedSidebar
      {...args}
      body={
        <>
          <ProjectGroup />
          <SidebarSeparator />
          <ProjectGroup labels={['Archive', 'Trash']} />
        </>
      }
    />
  ),
})

/** To give the pointer a second way to collapse, on the edge of the panel. */
export const RailOnEdge = meta.story({
  render: (args) => <ComposedSidebar {...args} rail />,
})

/** For a short menu that sits in the middle of the free space. */
export const GroupsAtCenter = meta.story({
  render: (args) => <ComposedSidebar {...args} align="center" />,
})

/** For a short menu that sits next to the footer. */
export const GroupsAtBottom = meta.story({
  render: (args) => <ComposedSidebar {...args} align="bottom" />,
})

/** To keep the first group at the top and the last one at the bottom. */
export const GroupsAtBothEnds = meta.story({
  render: (args) => (
    <ComposedSidebar
      {...args}
      align="between"
      body={
        <>
          <ProjectGroup />
          <ProjectGroup labels={['Archive', 'Trash']} />
        </>
      }
    />
  ),
})

/** When the menu is taller than the sidebar, it scrolls between header and footer. */
export const LongMenu = meta.story({
  render: (args) => (
    <ComposedSidebar {...args} body={<ProjectGroup labels={manyLabels} />} />
  ),
})

/** When a name is longer than the sidebar, it is cut with an ellipsis. */
export const TruncatedLabel = meta.story({
  render: (args) => (
    <ComposedSidebar
      {...args}
      body={
        <ProjectGroup
          labels={['Quarterly planning for the whole organization']}
        />
      }
    />
  ),
})
