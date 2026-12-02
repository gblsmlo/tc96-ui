import type { Meta, StoryObj } from '@storybook/react-vite'
import { Navbar3 } from '@tc96/ui/blocks/application/navbar/navbar-3'
import { fn } from 'storybook/test'
import {
  notifications,
  routes,
  user,
  userActions,
} from '../fixtures/navbar-3.ts'

const meta = {
  args: {
    notifications,
    onNavigate: fn(),
    onNotificationSelect: fn(),
    onNotificationsOpenChange: fn(),
    onUserAction: fn(),
    routes,
    user,
    userActions,
  },
  component: Navbar3,
  parameters: { layout: 'fullscreen' },
  title: 'Blocks/Application/Navbar/Navbar3',
} satisfies Meta<typeof Navbar3>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  name: 'Navbar3',
}
