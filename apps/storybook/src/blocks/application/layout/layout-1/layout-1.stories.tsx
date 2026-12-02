import type { Meta, StoryObj } from '@storybook/react-vite'
import { EmptyState1 } from '@tc96/ui/blocks/application/empty-state/empty-state-1'
import { Layout1 } from '@tc96/ui/blocks/application/layout/layout-1'
import { fn } from 'storybook/test'
import { withAppShell } from '../../../../templates/fixtures/app-shell'
import { guides } from '../../empty-state/fixtures/empty-state-1.ts'

const meta = {
  args: {
    centered: true,
    children: <EmptyState1 guides={guides} onCreate={fn()} onImport={fn()} />,
  },
  component: Layout1,
  decorators: [
    withAppShell({
      breadcrumbs: [{ label: 'Pessoas' }],
      href: '/contacts',
      scrollArea: false,
    }),
  ],
  parameters: { layout: 'fullscreen' },
  title: 'Blocks/Application/Layout/Layout1',
} satisfies Meta<typeof Layout1>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  name: 'Layout1',
}
