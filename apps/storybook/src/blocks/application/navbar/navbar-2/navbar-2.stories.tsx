import type { Meta, StoryObj } from '@storybook/react-vite'
import { Navbar2 } from '@tc96/ui/blocks/application/navbar/navbar-2'
import { fn } from 'storybook/test'
import { environments, organizations, projects } from '../fixtures/navbar-2.ts'

const meta = {
  args: {
    environmentId: 'staging',
    environments,
    onEnvironmentChange: fn(),
    onOrgChange: fn(),
    onProjectChange: fn(),
    organizationId: 'acme',
    organizations,
    projectId: 'checkout',
    projects,
  },
  component: Navbar2,
  parameters: { layout: 'fullscreen' },
  title: 'Blocks/Application/Navbar/Navbar2',
} satisfies Meta<typeof Navbar2>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  name: 'Navbar2',
}
