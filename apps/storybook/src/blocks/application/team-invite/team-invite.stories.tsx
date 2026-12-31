import type { Meta, StoryObj } from '@storybook/react-vite'
import { TeamInvite1 as TeamInvite1Block } from '@tc96/blocks/application/team-invite/team-invite-1'
import { fn } from 'storybook/test'
import { teamInvite1Labels } from '@tc96/locales/pt-BR/blocks/application/team-invite'

const meta = {
  component: TeamInvite1Block,
  parameters: { layout: 'padded' },
  title: 'Blocks/Application/Team Invite',
} satisfies Meta<typeof TeamInvite1Block>

export default meta

export const TeamInvite1: StoryObj<typeof TeamInvite1Block> = {
  args: {
    labels: {
      ...teamInvite1Labels,
      description:
        'Convide quem trabalha com você no Projeto Aurora para dividir tarefas e prazos.',
      title: 'Projeto Aurora ainda não tem equipe',
    },
    onCopyLink: fn(),
    onInvite: fn(),
  },
  name: 'TeamInvite1',
}
