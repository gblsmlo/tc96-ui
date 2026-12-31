import type { Meta, StoryObj } from '@storybook/react-vite'
import { TeamWidget1 as TeamWidget1Block } from '@tc96/blocks/widgets/team-widget/team-widget-1'
import { fn } from 'storybook/test'
import { profile } from './fixtures/team-widget-1.ts'
import { teamWidget1Labels } from '@tc96/locales/pt-BR/blocks/widgets/team-widget'

const meta = {
  component: TeamWidget1Block,
  decorators: [
    (Story) => (
      <div className="mx-auto w-full max-w-md">
        <Story />
      </div>
    ),
  ],
  parameters: { layout: 'padded' },
  title: 'Blocks/Widgets/Team',
} satisfies Meta<typeof TeamWidget1Block>

export default meta

export const TeamWidget1: StoryObj<typeof TeamWidget1Block> = {
  args: {
    onFollow: fn(),
    onMessage: fn(),
    profile,
  },
  name: 'TeamWidget1',
  render: (args) => (
    <TeamWidget1Block labels={teamWidget1Labels} locale="pt-BR" {...args} />
  ),
}
