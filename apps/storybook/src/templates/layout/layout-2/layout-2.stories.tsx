import type { Meta, StoryObj } from '@storybook/react-vite'
import { Layout2 } from '.'
import { Stats1 } from '@tc96/blocks/application/stats/stats-1'
import { Crm } from '@tc96/blocks/data/crm'
import { fn } from 'storybook/test'
import { withAppShell } from '../../fixtures/app-shell'
import { people, tags } from '../../../blocks/data/crm/fixtures/crm.ts'
import { stats } from '../../../blocks/application/stats/fixtures/stats-1.ts'

const meta = {
  args: {
    children: (
      <Crm
        catalogs={{ tags }}
        context="people"
        defaultState={{ layout: 'datatable' }}
        onAction={fn()}
        records={people}
      />
    ),
    top: <Stats1 stats={stats} />,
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
