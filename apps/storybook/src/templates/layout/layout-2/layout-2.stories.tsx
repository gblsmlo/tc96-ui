import type { Meta, StoryObj } from '@storybook/react-vite'
import { Layout2 } from '.'
import { Crm1 } from '@tc96/blocks/data/crm/crm-1'
import { fn } from 'storybook/test'
import { withAppShell } from '../../fixtures/app-shell'
import { people, tags } from '../../../blocks/data/crm/fixtures/crm.ts'
import { PeopleStats } from '../fixtures/people-stats.tsx'

const meta = {
  args: {
    children: (
      <Crm1
        catalogs={{ tags }}
        defaultState={{ layout: 'datatable' }}
        onAction={fn()}
        records={people}
      />
    ),
    top: <PeopleStats />,
  },
  component: Layout2,
  decorators: [
    withAppShell({ breadcrumbs: [{ label: 'Pessoas' }], href: '/contacts' }),
  ],
  parameters: { layout: 'fullscreen' },
  title: 'Templates/Layout/Layout2',
} satisfies Meta<typeof Layout2>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  name: 'Layout2',
}
