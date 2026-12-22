import { Navbar4 } from '@tc96/blocks/application/navbar/navbar-4'
import { fn } from 'storybook/test'
import preview from '../../../../../.storybook/preview'
import { documentTitle, savedText } from '../fixtures/navbar-4.ts'

const meta = preview.meta({
  args: {
    active: true,
    onActiveChange: fn(),
    onClose: fn(),
    onHistory: fn(),
    onSubmit: fn(),
    onTest: fn(),
    savedText,
    title: documentTitle,
  },
  component: Navbar4,
  parameters: { layout: 'fullscreen' },
  tags: ['!autodocs'],
  title: 'Blocks/Application/Navbar/Navbar4',
})

export const Default = meta.story({ name: 'Navbar4' })
