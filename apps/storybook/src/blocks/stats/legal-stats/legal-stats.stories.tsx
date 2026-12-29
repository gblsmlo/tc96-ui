import type { Meta, StoryObj } from '@storybook/react-vite'
import { LegalStats1 as LegalStats1Block } from '@tc96/blocks/stats/legal-stats/legal-stats-1'
import { legalStats1Summary } from './fixtures/legal-stats-1'
import { legalStats1PtBr } from './fixtures/legal-stats-1-texts'

const meta = {
  component: LegalStats1Block,
  decorators: [
    (Story) => (
      <div className="mx-auto w-full max-w-7xl">
        <Story />
      </div>
    ),
  ],
  parameters: { layout: 'padded' },
  title: 'Blocks/Stats/Legal',
} satisfies Meta<typeof LegalStats1Block>

export default meta

export const LegalStats1: StoryObj<typeof LegalStats1Block> = {
  args: { summary: legalStats1Summary },
  name: 'LegalStats1',
  render: (args) => <LegalStats1Block {...legalStats1PtBr} {...args} />,
}
