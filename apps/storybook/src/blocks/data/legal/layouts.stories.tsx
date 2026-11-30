import type { Meta, StoryObj } from '@storybook/react-vite'
import type { LegalContext } from '@tc96/ui/blocks/data/legal'
import { legalControlArgs } from './legal-controls.ts'
import { ComposedLegal } from './legal-layouts.tsx'

const meta = {
  parameters: { layout: 'fullscreen' },
  tags: ['!autodocs'],
  title: 'Blocks/Data/Legal/Layouts',
} satisfies Meta

export default meta

type Story = StoryObj<typeof meta>

const layout = (context: LegalContext): Story => ({
  render: () => (
    <div className="h-svh p-6">
      <ComposedLegal {...legalControlArgs} context={context} />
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
