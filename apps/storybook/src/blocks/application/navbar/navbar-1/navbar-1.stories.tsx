import { Navbar1 } from '@tc96/blocks/application/navbar/navbar-1'
import { MenuItem, MenuSeparator } from '@tc96/primitives/menu'
import { fn } from 'storybook/test'
import preview from '../../../../../.storybook/preview'
import { breadcrumbs, collaborators } from '../fixtures/navbar-1.ts'

const meta = preview.meta({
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
  tags: ['!autodocs'],
  title: 'Blocks/Application/Navbar/Navbar1',
})

export const Default = meta.story({ name: 'Navbar1' })
