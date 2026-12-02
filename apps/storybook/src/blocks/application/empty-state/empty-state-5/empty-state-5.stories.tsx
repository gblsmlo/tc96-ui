import type { Meta, StoryObj } from '@storybook/react-vite'
import { EmptyState5 } from '@tc96/ui/blocks/application/empty-state/empty-state-5'
import { fn } from 'storybook/test'
import { connectors } from '../fixtures/empty-state-5.ts'

const meta = {
  args: {
    connectors,
    labels: {
      description:
        'Conecte onde ficam os contratos da Padaria Estrela para importá-los de uma vez.',
    },
    onConnect: fn(),
  },
  component: EmptyState5,
  parameters: { layout: 'padded' },
  title: 'Blocks/Application/Empty State/EmptyState5',
} satisfies Meta<typeof EmptyState5>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  name: 'EmptyState5',
}
