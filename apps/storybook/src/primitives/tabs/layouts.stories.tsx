import type { Meta, StoryObj } from '@storybook/react-vite'
import { Tabs } from '@tc96/primitives/tabs'
import {
  ProjectTabs,
  renderProjectTabs,
  tabsArgs,
  tabsDecorators,
} from './tabs-fixtures'

const meta = {
  args: tabsArgs,
  component: Tabs,
  decorators: tabsDecorators,
  render: renderProjectTabs,
  tags: ['!autodocs'],
  title: 'Primitives/Tabs/Layouts',
} satisfies Meta<typeof Tabs>

export default meta

type Story = StoryObj<typeof meta>

/** An icon sits before each label. Choose it when the icon helps the reader recognize the tab at a glance. */
export const IconBeforeLabel: Story = {
  render: (args) => <ProjectTabs {...args} icons />,
}

/** Each tab shows only its icon, named through `aria-label`. Choose it when space is tight and the icons are familiar. */
export const IconOnly: Story = {
  render: (args) => <ProjectTabs {...args} iconOnly />,
}

/** The list stretches across the container and the tabs share its width. Choose it when the tabs are the main navigation of a narrow panel. */
export const FullWidth: Story = {
  render: (args) => <ProjectTabs {...args} list={{ className: 'w-full' }} />,
}

/** The list stands in a column beside the panel. Choose it for many tabs or for a settings screen with a side menu. */
export const Vertical: Story = {
  args: { orientation: 'vertical' },
}
