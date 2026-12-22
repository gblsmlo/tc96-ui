import { Navbar5 } from '@tc96/blocks/application/navbar/navbar-5'
import { fn } from 'storybook/test'
import preview from '../../../../../.storybook/preview'
import { actions, breadcrumb, people } from '../fixtures/navbar-5.ts'

const meta = preview.meta({
  args: {
    actions,
    breadcrumb,
    maxPeople: 3,
    onPublish: fn(),
    onPublishAction: fn(),
    people,
    status: 'draft',
  },
  component: Navbar5,
  parameters: { layout: 'fullscreen' },
  tags: ['!autodocs'],
  title: 'Blocks/Application/Navbar/Navbar5',
})

export const Default = meta.story({ name: 'Navbar5' })
