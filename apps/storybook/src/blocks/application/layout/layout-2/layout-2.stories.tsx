import type { Meta, StoryObj } from '@storybook/react-vite'
import { Layout2 } from '@tc96/ui/blocks/application/layout/layout-2'
import { Stats1 } from '@tc96/ui/blocks/application/stats/stats-1'
import { Crm } from '@tc96/ui/blocks/data/crm'
import { fn } from 'storybook/test'
import { withAppShell } from '../../../../templates/fixtures/app-shell'
import { people, tags } from '../../../data/crm/fixtures/crm.ts'
import { stats } from '../../stats/fixtures/stats-1.ts'

const meta = {
  args: {
    children: (
      <Crm
        context="contacts"
        mode="table"
        onCreate={fn()}
        onOpen={fn()}
        records={people}
        tags={tags}
        variant="people"
      />
    ),
    top: <Stats1 stats={stats} />,
  },
  component: Layout2,
  decorators: [
    withAppShell({ breadcrumbs: [{ label: 'Pessoas' }], href: '/contacts' }),
  ],
  parameters: { layout: 'fullscreen' },
  title: 'Blocks/Application/Layout/Layout2',
} satisfies Meta<typeof Layout2>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  name: 'Layout2',
}
