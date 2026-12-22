import { PaletteIcon } from '@phosphor-icons/react'
import { Navbar11 } from '@tc96/blocks/application/navbar/navbar-11'
import { IconFrame } from '@tc96/primitives/icon-frame'
import { MenuItem } from '@tc96/primitives/menu'
import { fn } from 'storybook/test'
import preview from '../../../../../.storybook/preview'
import {
  brandName,
  sections,
  sources,
  user,
  userActions,
  version,
} from '../fixtures/navbar-11.ts'

const meta = preview.meta({
  args: {
    logo: (
      <IconFrame shape="rounded" size="sm">
        <PaletteIcon aria-hidden="true" />
      </IconFrame>
    ),
    menu: userActions.map((action) => (
      <MenuItem
        key={action.id}
        variant={action.destructive ? 'destructive' : undefined}
      >
        {action.label}
      </MenuItem>
    )),
    name: brandName,
    onSectionChange: fn(),
    onSourceChange: fn(),
    section: 'tokens',
    sections,
    source: 'shadcn',
    sources,
    user,
    version,
  },
  component: Navbar11,
  parameters: { layout: 'fullscreen' },
  tags: ['!autodocs'],
  title: 'Blocks/Application/Navbar/Navbar11',
})

export const Default = meta.story({ name: 'Navbar11' })
