import type { Meta, StoryObj } from '@storybook/react-vite'
import { CampaignWidget1 as CampaignWidget1Block } from '@tc96/blocks/widgets/campaign-widget/campaign-widget-1'
import { campaignWidget1PtBr } from './fixtures/campaign-widget-1-texts.ts'
import { campaignWidget1Args } from './fixtures/campaign-widget-1.ts'

const meta = {
  component: CampaignWidget1Block,
  decorators: [
    (Story) => (
      <div className="mx-auto w-full max-w-sm">
        <Story />
      </div>
    ),
  ],
  parameters: { layout: 'padded' },
  title: 'Blocks/Widgets/Campaign',
} satisfies Meta<typeof CampaignWidget1Block>

export default meta

export const CampaignWidget1: StoryObj<typeof CampaignWidget1Block> = {
  args: campaignWidget1Args,
  name: 'CampaignWidget1',
  render: (args) => <CampaignWidget1Block {...campaignWidget1PtBr} {...args} />,
}
