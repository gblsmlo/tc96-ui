import { Navbar2 } from '@tc96/blocks/application/navbar/navbar-2'
import { fn } from 'storybook/test'
import preview from '../../../../../.storybook/preview'
import { environments, organizations, projects } from '../fixtures/navbar-2.ts'

const meta = preview.meta({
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
  tags: ['!autodocs'],
  title: 'Blocks/Application/Navbar/Navbar2',
})

export const Default = meta.story({ name: 'Navbar2' })
