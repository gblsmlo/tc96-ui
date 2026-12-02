import type { Meta, StoryObj } from '@storybook/react-vite'
import { Navbar5 } from '@tc96/ui/blocks/application/navbar/navbar-5'
import { fn } from 'storybook/test'
import { actions, breadcrumb, people } from '../fixtures/navbar-5.ts'

const meta = {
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
  title: 'Blocks/Application/Navbar/Navbar5',
} satisfies Meta<typeof Navbar5>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  name: 'Navbar5',
}
