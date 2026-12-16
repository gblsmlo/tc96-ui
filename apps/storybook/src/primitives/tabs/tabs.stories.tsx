import type { Meta, StoryObj } from '@storybook/react-vite'
import { Tabs, TabsList, TabsPanel, TabsTab } from '@tc96/primitives/tabs'
import { renderProjectTabs, tabsArgs, tabsDecorators } from './tabs-fixtures'

const meta = {
  args: tabsArgs,
  component: Tabs,
  decorators: tabsDecorators,
  render: renderProjectTabs,
  subcomponents: { TabsList, TabsPanel, TabsTab },
  tags: ['autodocs'],
  title: 'Primitives/Tabs',
} satisfies Meta<typeof Tabs>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}
