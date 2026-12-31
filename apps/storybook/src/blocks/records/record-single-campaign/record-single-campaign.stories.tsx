import type { Meta, StoryObj } from '@storybook/react-vite'
import { RecordSingleCampaign1 as RecordSingleCampaign1Block } from '@tc96/blocks/records/record-single'
import { CampaignWidget1 } from '@tc96/blocks/widgets/campaign-widget/campaign-widget-1'
import { fn } from 'storybook/test'
import { campaignNumbersArgs } from '../../widgets/campaign-widget/fixtures/campaign-numbers.ts'
import { recordActivityStory } from '../shared/record-single/record-activity-story.ts'
import {
  recordSingleArgs,
  recordSingleArgTypes,
  recordSingleParameters,
  StatefulRecordSingle,
} from '../shared/record-single/record-single-story.tsx'
import {
  campaign,
  campaignActivities,
  campaignActivitySeenAt,
} from './fixtures/record-single-campaign-1.ts'
import { campaignWidget1Labels } from '@tc96/locales/pt-BR/blocks/widgets/campaign-widget'
import { recordSingleCampaign1Schemas } from '@tc96/blocks/records/record-single-campaign/record-single-campaign-1'
import { withTexts } from '@tc96/core/texts'
import { recordSingleCampaign1Texts } from '@tc96/locales/pt-BR/blocks/records/record-single-campaign'

const meta = {
  component: RecordSingleCampaign1Block,
  parameters: recordSingleParameters,
  tags: ['!autodocs'],
  title: 'Blocks/Records/Record Single',
} satisfies Meta<typeof RecordSingleCampaign1Block>

export default meta

export const RecordSingleCampaign1: StoryObj<
  typeof RecordSingleCampaign1Block
> = {
  ...recordActivityStory('campaign', {
    entries: campaignActivities,
    seenAt: campaignActivitySeenAt,
  }),
  args: {
    ...recordSingleArgs,
    ...campaign,
    onItemAction: fn(),
    schemas: withTexts(
      recordSingleCampaign1Schemas,
      recordSingleCampaign1Texts,
    ),
  },
  argTypes: { ...recordSingleArgTypes, summary: { control: false } },
  name: 'RecordSingleCampaign1',
  render: (args) => (
    <StatefulRecordSingle
      args={{
        ...args,
        summary: (
          <CampaignWidget1
            labels={campaignWidget1Labels}
            {...campaignNumbersArgs}
            pending={args.pending}
          />
        ),
      }}
      block={RecordSingleCampaign1Block}
      record="campaign"
    />
  ),
}
