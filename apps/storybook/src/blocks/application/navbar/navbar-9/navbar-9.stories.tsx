import { Navbar9 } from '@tc96/blocks/application/navbar/navbar-9'
import { fn } from 'storybook/test'
import preview from '../../../../../.storybook/preview'
import { branches, path } from '../fixtures/navbar-9.ts'

const meta = preview.meta({
  args: {
    branch: 'main',
    branches,
    name: 'Código Vivo',
    onBranchChange: fn(),
    onRun: fn(),
    onShare: fn(),
    path,
  },
  component: Navbar9,
  parameters: { layout: 'fullscreen' },
  tags: ['!autodocs'],
  title: 'Blocks/Application/Navbar/Navbar9',
})

export const Default = meta.story({ name: 'Navbar9' })
