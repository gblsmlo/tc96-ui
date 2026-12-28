import type { Meta, StoryObj } from '@storybook/react-native'
import { RouterApp, tabsRoutes } from './shell-fixtures'

const meta = {
  title: 'Patterns/Shell',
  component: RouterApp,
  args: { routes: tabsRoutes },
  parameters: { noSafeArea: true, storybookUIVisibility: 'hidden' },
} satisfies Meta<typeof RouterApp>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}
