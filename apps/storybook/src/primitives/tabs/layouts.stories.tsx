import { Tabs } from '@tc96/primitives/tabs'
import { fn } from 'storybook/test'
import preview from '../../../.storybook/preview'
import { ProjectTabs, TabsCanvas, tabsArgs } from './tabs-fixtures.tsx'

const meta = preview.meta({
  title: 'Primitives/Tabs/Layouts',
  component: Tabs,
  tags: ['!autodocs'],
  decorators: [TabsCanvas],
  args: { ...tabsArgs, onValueChange: fn() },
  render: (args) => <ProjectTabs {...args} />,
})

/** When an icon makes each section quicker to recognise. */
export const IconBeforeLabel = meta.story({
  render: (args) => <ProjectTabs {...args} icons />,
})

/** When space is tight and the icons are well known. */
export const WithoutLabel = meta.story({
  render: (args) => <ProjectTabs {...args} iconOnly />,
})

/** When the tabs should share the whole width of their container. */
export const FullWidthList = meta.story({
  render: (args) => <ProjectTabs {...args} list={{ className: 'w-full' }} />,
})

/** When the sections are many or the labels long, as in a settings area. */
export const ListBesidePanel = meta.story({
  args: { orientation: 'vertical' },
})
