import { Navbar12 } from '@tc96/blocks/application/navbar/navbar-12'
import preview from '../../../../../.storybook/preview'
import { cta, items, logo, name } from '../fixtures/navbar-12.tsx'

const meta = preview.meta({
  args: {
    cta,
    items,
    logo,
    name,
  },
  component: Navbar12,
  parameters: { layout: 'fullscreen' },
  tags: ['!autodocs'],
  title: 'Blocks/Application/Navbar/Navbar12',
})

export const Default = meta.story({ name: 'Navbar12' })
