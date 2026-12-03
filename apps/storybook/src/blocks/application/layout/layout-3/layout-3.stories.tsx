import type { Meta, StoryObj } from '@storybook/react-vite'
import { Layout3 } from '@tc96/ui/blocks/application/layout/layout-3'
import { Stats1 } from '@tc96/ui/blocks/application/stats/stats-1'
import { Crm } from '@tc96/ui/blocks/data/crm'
import { Button } from '@tc96/ui/button'
import { Text } from '@tc96/ui/text'
import { fn } from 'storybook/test'
import { withAppShell } from '../../../../templates/fixtures/app-shell'
import { people, tags } from '../../../data/crm/fixtures/crm.ts'
import { stats } from '../../stats/fixtures/stats-1.ts'

const meta = {
  args: {
    bottom: (
      <div className="flex flex-wrap items-center justify-between gap-2">
        <Text foreground="muted" size="sm">
          Dados atualizados há 5 minutos
        </Text>
        <Button onClick={fn()} size="sm" variant="outline">
          Exportar
        </Button>
      </div>
    ),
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
  component: Layout3,
  decorators: [
    withAppShell({ breadcrumbs: [{ label: 'Pessoas' }], href: '/contacts' }),
  ],
  parameters: { layout: 'fullscreen' },
  title: 'Blocks/Application/Layout/Layout3',
} satisfies Meta<typeof Layout3>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  name: 'Layout3',
}
