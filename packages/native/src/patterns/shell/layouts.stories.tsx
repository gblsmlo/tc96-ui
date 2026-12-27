import type { Meta, StoryObj } from '@storybook/react-native'
import {
  floatingTabsRoutes,
  largeTitleRoutes,
  listRoutes,
  RouterApp,
  stackOnlyRoutes,
} from './shell-fixtures'

const meta = {
  title: 'Patterns/Shell/Layouts',
  component: RouterApp,
  args: { routes: stackOnlyRoutes },
  parameters: { noSafeArea: true, storybookUIVisibility: 'hidden' },
} satisfies Meta<typeof RouterApp>

export default meta

type Story = StoryObj<typeof meta>

/** When the app has one place only: a stack with no tab bar. */
export const StackOnly: Story = {}

/** When the tab bar floats over the content, the same on iOS and Android. */
export const FloatingTabs: Story = { args: { routes: floatingTabsRoutes } }

/** When the title leads the screen: it shrinks as the content scrolls, on iOS. */
export const LargeTitle: Story = { args: { routes: largeTitleRoutes } }

/** When a long list draws only the rows in view: the list scrolls, not the screen. */
export const LongList: Story = { args: { routes: listRoutes } }
