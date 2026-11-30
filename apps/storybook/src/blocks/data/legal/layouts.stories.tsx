import type { Meta, StoryObj } from '@storybook/react-vite'
import type { Legal1Context } from '@tc96/ui/blocks/data/legal/legal-1'
import { legal1ControlArgs } from './legal-1-controls.ts'
import { ComposedLegal1 } from './legal-1-layouts.tsx'

const meta = {
  parameters: { layout: 'fullscreen' },
  tags: ['!autodocs'],
  title: 'Blocks/Data/Legal/Layouts',
} satisfies Meta

export default meta

type Story = StoryObj<typeof meta>

const layout = (context: Legal1Context): Story => ({
  render: () => (
    <div className="h-svh p-6">
      <ComposedLegal1 {...legal1ControlArgs} context={context} />
    </div>
  ),
})

export const Matters = layout('matters')

export const Deadlines = layout('deadlines')

export const Publications = layout('publications')

export const Monitoring = layout('monitoring')

export const Contracts = layout('contracts')

export const Fees = layout('fees')

export const Clients = layout('clients')
