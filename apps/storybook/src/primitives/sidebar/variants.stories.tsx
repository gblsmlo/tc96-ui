import { Sidebar } from '@tc96/primitives/sidebar'
import preview from '../../../.storybook/preview'
import { ComposedSidebar, ProjectGroup } from './sidebar-fixtures.tsx'

const meta = preview.meta({
  title: 'Primitives/Sidebar/Variants',
  component: Sidebar,
  tags: ['!autodocs'],
  parameters: { layout: 'fullscreen' },
  render: (args) => <ComposedSidebar {...args} />,
})

/** For a panel that reads as a card above the page. */
export const Floating = meta.story({ args: { variant: 'floating' } })

/** For an app where the content reads as a card inside the sidebar's surface. */
export const Inset = meta.story({ args: { variant: 'inset' } })

/** For menu items that need a visible boundary. */
export const MenuButtonOutline = meta.story({
  render: (args) => (
    <ComposedSidebar
      {...args}
      body={<ProjectGroup buttonVariant="outline" />}
    />
  ),
})
