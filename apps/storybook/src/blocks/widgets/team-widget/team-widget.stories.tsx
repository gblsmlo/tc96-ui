import type { Meta, StoryObj } from '@storybook/react-vite'
import { TeamWidget1 as TeamWidget1Block } from '@tc96/blocks/widgets/team-widget/team-widget-1'
import { fn } from 'storybook/test'
import { teamWidget1PtBr } from '../../../vocabulary/pt-br/blocks/widgets/team-widget/team-widget-1.ts'
import { profile } from './fixtures/team-widget-1.ts'

const meta = {
  component: TeamWidget1Block,
  parameters: { layout: 'padded' },
  title: 'Blocks/Widgets/Team Widget',
} satisfies Meta<typeof TeamWidget1Block>

export default meta

export const TeamWidget1: StoryObj<typeof TeamWidget1Block> = {
  args: {
    className: 'max-w-sm',
    onFollow: fn(),
    onMessage: fn(),
    profile,
  },
  name: 'TeamWidget1',
  render: (args) => (
    <TeamWidget1Block {...teamWidget1PtBr} locale="pt-BR" {...args} />
  ),
}
