import { Navbar3 } from '@tc96/blocks/application/navbar/navbar-3'
import { fn } from 'storybook/test'
import preview from '../../../../../.storybook/preview'
import {
  notifications,
  routes,
  user,
  userActions,
} from '../fixtures/navbar-3.ts'

const meta = preview.meta({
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
  tags: ['!autodocs'],
  title: 'Blocks/Application/Navbar/Navbar3',
})

export const Default = meta.story({ name: 'Navbar3' })
