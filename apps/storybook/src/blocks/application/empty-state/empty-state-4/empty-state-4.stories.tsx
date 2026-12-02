import type { Meta, StoryObj } from '@storybook/react-vite'
import { EmptyState4 } from '@tc96/ui/blocks/application/empty-state/empty-state-4'
import { fn } from 'storybook/test'

const meta = {
  args: {
    labels: {
      description:
        'Convide quem trabalha com você no Projeto Aurora para dividir tarefas e prazos.',
      title: 'Projeto Aurora ainda não tem equipe',
    },
    onCopyLink: fn(),
    onInvite: fn(),
  },
  component: EmptyState4,
  parameters: { layout: 'padded' },
  title: 'Blocks/Application/Empty State/EmptyState4',
} satisfies Meta<typeof EmptyState4>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  name: 'EmptyState4',
}
