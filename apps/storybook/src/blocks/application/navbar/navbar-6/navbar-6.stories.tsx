import { Navbar6 } from '@tc96/blocks/application/navbar/navbar-6'
import { MenuItem, MenuSeparator } from '@tc96/primitives/menu'
import { fn } from 'storybook/test'
import preview from '../../../../../.storybook/preview'
import {
  breadcrumb,
  filterOptions,
  people,
  sortOptions,
} from '../fixtures/navbar-6.ts'

const meta = preview.meta({
  args: {
    breadcrumb,
    filterOptions,
    filters: [],
    maxPeople: 3,
    menu: (
      <>
        <MenuItem>Duplicar quadro</MenuItem>
        <MenuItem>Arquivar quadro</MenuItem>
        <MenuSeparator />
        <MenuItem variant="destructive">Excluir quadro</MenuItem>
      </>
    ),
    onFiltersChange: fn(),
    onInvite: fn(),
    onSortChange: fn(),
    people,
    sort: 'recent',
    sortOptions,
  },
  component: Navbar6,
  parameters: { layout: 'fullscreen' },
  tags: ['!autodocs'],
  title: 'Blocks/Application/Navbar/Navbar6',
})

export const Default = meta.story({ name: 'Navbar6' })
