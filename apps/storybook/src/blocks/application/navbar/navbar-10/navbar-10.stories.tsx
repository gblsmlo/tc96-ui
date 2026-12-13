import { HexagonIcon } from '@phosphor-icons/react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { Navbar10 } from '@tc96/blocks/application/navbar/navbar-10'
import { MenuItem } from '@tc96/primitives/menu'
import { fn } from 'storybook/test'
import { menuActions, services, user } from '../fixtures/navbar-10.ts'

const meta = {
  args: {
    logo: (
      <HexagonIcon
        aria-hidden="true"
        className="size-5 text-primary"
        weight="fill"
      />
    ),
    menu: menuActions.map((action) => (
      <MenuItem
        key={action.id}
        variant={action.destructive ? 'destructive' : undefined}
      >
        {action.label}
      </MenuItem>
    )),
    method: 'GET',
    name: 'Portal Dev',
    onMethodChange: fn(),
    onPathChange: fn(),
    onSend: fn(),
    onServiceChange: fn(),
    path: '/modelos/{id}',
    service: 'models',
    services,
    user,
  },
  component: Navbar10,
  parameters: { layout: 'fullscreen' },
  title: 'Blocks/Application/Navbar/Navbar10',
} satisfies Meta<typeof Navbar10>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  name: 'Navbar10',
}
