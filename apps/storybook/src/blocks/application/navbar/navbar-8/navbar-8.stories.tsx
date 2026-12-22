import {
  GearIcon,
  HexagonIcon,
  SignOutIcon,
  UserIcon,
} from '@phosphor-icons/react'
import { Navbar8 } from '@tc96/blocks/application/navbar/navbar-8'
import { IconFrame } from '@tc96/primitives/icon-frame'
import { MenuItem } from '@tc96/primitives/menu'
import { fn } from 'storybook/test'
import preview from '../../../../../.storybook/preview'
import { categories, notifications, user } from '../fixtures/navbar-8.ts'

const meta = preview.meta({
  args: {
    categories,
    category: 'all',
    logo: (
      <IconFrame shape="rounded" size="sm" variant="color">
        <HexagonIcon weight="fill" />
      </IconFrame>
    ),
    menu: (
      <>
        <MenuItem>
          <UserIcon />
          Meu perfil
        </MenuItem>
        <MenuItem>
          <GearIcon />
          Configurações
        </MenuItem>
        <MenuItem variant="destructive">
          <SignOutIcon />
          Sair
        </MenuItem>
      </>
    ),
    name: 'Orbit Agentes',
    notifications: notifications.map((item, index) => ({
      ...item,
      read: index >= 3,
    })),
    onCategoryChange: fn(),
    onDeploy: fn(),
    onNotificationSelect: fn(),
    user,
  },
  component: Navbar8,
  parameters: { layout: 'fullscreen' },
  tags: ['!autodocs'],
  title: 'Blocks/Application/Navbar/Navbar8',
})

export const Default = meta.story({ name: 'Navbar8' })
