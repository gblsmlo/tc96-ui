import type { Meta, StoryObj } from '@storybook/react-vite'
import { Layout3 as Layout3Block } from '@tc96/ui/blocks/application/layout/layout-3'
import { Stats1 } from '@tc96/ui/blocks/application/stats/stats-1'
import { Button } from '@tc96/ui/button'
import { Text } from '@tc96/ui/text'
import { fn } from 'storybook/test'
import { withAppShell } from '../../../../templates/fixtures/app-shell'
import { crm1ControlArgs } from '../../../data/crm/crm-1/crm-1-controls.ts'
import { ComposedCrm1 } from '../../../data/crm/crm-1/crm-1-layouts.tsx'
import { stats } from '../../stats/fixtures/stats-1.ts'

const onExport = fn()

function ContactsPage() {
  return (
    <Layout3Block
      bottom={
        <div className="flex flex-wrap items-center justify-between gap-2">
          <Text foreground="muted" size="sm">
            Dados atualizados há 5 minutos
          </Text>
          <Button onClick={onExport} size="sm" variant="outline">
            Exportar
          </Button>
        </div>
      }
      top={<Stats1 stats={stats} />}
    >
      <ComposedCrm1 {...crm1ControlArgs} />
    </Layout3Block>
  )
}

const meta = {
  component: ContactsPage,
  decorators: [
    withAppShell({ breadcrumbs: [{ label: 'Pessoas' }], href: '/contacts' }),
  ],
  parameters: { layout: 'fullscreen' },
  tags: ['!autodocs'],
  title: 'Blocks/Application/Layout/Layout3',
} satisfies Meta<typeof ContactsPage>

export default meta

type Story = StoryObj<typeof meta>

export const Layout3: Story = {
  parameters: {
    docs: {
      description: {
        story:
          'Three slots with `gap-4` between them, in the content of `AppShell1`: `top` for the stats (`Stats1`), the `children` for the collection view (`Crm1`) and `bottom` for anything else, here the update time and Exportar.',
      },
    },
  },
}
