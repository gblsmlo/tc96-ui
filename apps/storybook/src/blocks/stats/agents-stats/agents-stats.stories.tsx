import type { Meta, StoryObj } from '@storybook/react-vite'
import { AgentsStats1 as AgentsStats1Block } from '@tc96/blocks/stats/agents-stats/agents-stats-1'
import { agentsStats1Now, agentsStats1Summary } from './fixtures/agents-stats-1'
import { agentsStats1PtBr } from './fixtures/agents-stats-1-texts'

const meta = {
  component: AgentsStats1Block,
  decorators: [
    (Story) => (
      <div className="mx-auto w-full max-w-7xl">
        <Story />
      </div>
    ),
  ],
  parameters: { layout: 'padded' },
  title: 'Blocks/Stats/Agents',
} satisfies Meta<typeof AgentsStats1Block>

export default meta

export const AgentsStats1: StoryObj<typeof AgentsStats1Block> = {
  args: { now: agentsStats1Now, summary: agentsStats1Summary },
  name: 'AgentsStats1',
  render: (args) => <AgentsStats1Block {...agentsStats1PtBr} {...args} />,
}
