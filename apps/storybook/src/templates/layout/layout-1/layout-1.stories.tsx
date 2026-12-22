import type { Meta, StoryObj } from '@storybook/react-vite'
import { EmptyState1 } from '@tc96/blocks/application/empty-state/empty-state-1'
import { Layout1 } from '.'
import { fn } from 'storybook/test'
import { withAppShell } from '../../fixtures/app-shell'
import { guides } from '../../../blocks/application/empty-state/fixtures/empty-state-1.ts'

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
  title: 'Templates/Layout/Layout1',
} satisfies Meta<typeof Layout1>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  name: 'Layout1',
}
