import type { Meta, StoryObj } from '@storybook/react-vite'
import { CampaignWidget1 as CampaignWidget1Block } from '@tc96/blocks/widgets/campaign-widget/campaign-widget-1'
import { CampaignWidget2 as CampaignWidget2Block } from '@tc96/blocks/widgets/campaign-widget/campaign-widget-2'
import { campaignNumbersPtBr } from './fixtures/campaign-numbers-texts.ts'
import { campaignNumbersArgs } from './fixtures/campaign-numbers.ts'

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
  subcomponents: { CampaignWidget2: CampaignWidget2Block },
  title: 'Blocks/Widgets/Campaign',
} satisfies Meta<typeof CampaignWidget1Block>

export default meta

export const CampaignWidget1: StoryObj<typeof CampaignWidget1Block> = {
  args: campaignNumbersArgs,
  name: 'CampaignWidget1',
  render: (args) => <CampaignWidget1Block {...campaignNumbersPtBr} {...args} />,
}

export const CampaignWidget2: StoryObj<typeof CampaignWidget2Block> = {
  args: campaignNumbersArgs,
  name: 'CampaignWidget2',
  render: (args) => <CampaignWidget2Block {...campaignNumbersPtBr} {...args} />,
}
