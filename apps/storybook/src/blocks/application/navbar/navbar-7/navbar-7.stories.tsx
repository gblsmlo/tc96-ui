import type { Meta, StoryObj } from '@storybook/react-vite'
import { Navbar7 } from '@tc96/blocks/application/navbar/navbar-7'
import { MenuItem } from '@tc96/primitives/menu'
import { fn } from 'storybook/test'
import {
  breadcrumb,
  novemberRange,
  refreshOptions,
  searchItems,
} from '../fixtures/navbar-7.ts'

const meta = {
  args: {
    breadcrumb,
    compare: false,
    menu: (
      <>
        <MenuItem>Exportar como PDF</MenuItem>
        <MenuItem>Duplicar painel</MenuItem>
        <MenuItem variant="destructive">Excluir painel</MenuItem>
      </>
    ),
    onCompareChange: fn(),
    onRangeChange: fn(),
    onRefresh: fn(),
    onRefreshIntervalChange: fn(),
    onSearchSelect: fn(),
    onShare: fn(),
    range: novemberRange,
    refreshInterval: 'off',
    refreshOptions,
    searchItems,
  },
  component: Navbar7,
  parameters: { layout: 'fullscreen' },
  title: 'Blocks/Application/Navbar/Navbar7',
} satisfies Meta<typeof Navbar7>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  name: 'Navbar7',
}
