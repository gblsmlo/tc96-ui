import type { Meta, StoryObj } from '@storybook/react-vite'
import { Layout2 as Layout2Block } from '@tc96/ui/blocks/application/layout/layout-2'
import { Stats1 } from '@tc96/ui/blocks/application/stats/stats-1'
import { withAppShell } from '../../../../templates/fixtures/app-shell'
import { crm1ControlArgs } from '../../../data/crm/crm-1/crm-1-controls.ts'
import { ComposedCrm1 } from '../../../data/crm/crm-1/crm-1-layouts.tsx'
import { stats } from '../../stats/fixtures/stats-1.ts'

function ContactsPage() {
  return (
    <Layout2Block top={<Stats1 stats={stats} />}>
      <ComposedCrm1 {...crm1ControlArgs} />
    </Layout2Block>
  )
}

const meta = {
  component: ContactsPage,
  decorators: [
    withAppShell({ breadcrumbs: [{ label: 'Pessoas' }], href: '/contacts' }),
  ],
  parameters: { layout: 'fullscreen' },
  tags: ['!autodocs'],
  title: 'Blocks/Application/Layout/Layout2',
} satisfies Meta<typeof ContactsPage>

export default meta

type Story = StoryObj<typeof meta>

export const Layout2: Story = {
  parameters: {
    docs: {
      description: {
        story:
          'Two slots with `gap-4` between them, in the content of `AppShell1`: `top` for the stats (`Stats1`) and the `children` for the collection view (`Crm1`), which grows to fill the rest of the page.',
      },
    },
  },
}
