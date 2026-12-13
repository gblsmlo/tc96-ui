import type { Meta, StoryObj } from '@storybook/react-vite'
import { Navbar1 } from '@tc96/blocks/application/navbar/navbar-1'
import { MenuItem, MenuSeparator } from '@tc96/primitives/menu'
import { fn } from 'storybook/test'
import { breadcrumbs, collaborators } from '../fixtures/navbar-1.ts'

const meta = {
  args: {
    breadcrumbs,
    collaborators,
    menu: (
      <>
        <MenuItem>Duplicar projeto</MenuItem>
        <MenuItem>Arquivar projeto</MenuItem>
        <MenuSeparator />
        <MenuItem variant="destructive">Excluir projeto</MenuItem>
      </>
    ),
    onShare: fn(),
  },
  component: Navbar1,
  parameters: { layout: 'fullscreen' },
  title: 'Blocks/Application/Navbar/Navbar1',
} satisfies Meta<typeof Navbar1>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  name: 'Navbar1',
}
