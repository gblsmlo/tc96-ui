import type { Meta, StoryObj } from '@storybook/react-vite'
import { RecordSingleCampaigns1 as RecordSingleCampaigns1Block } from '@tc96/blocks/records/record-single-campaigns/record-single-campaigns-1'
import { CampaignWidget1 } from '@tc96/blocks/widgets/campaign-widget/campaign-widget-1'
import { campaignWidget1PtBr } from '../../widgets/campaign-widget/fixtures/campaign-widget-1-texts.ts'
import { campaignWidget1Args } from '../../widgets/campaign-widget/fixtures/campaign-widget-1.ts'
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
} from './fixtures/record-single-campaigns-1.ts'
import {
  recordSingleCampaigns1Labels,
  recordSingleCampaigns1SchemasPtBr,
} from './fixtures/record-single-campaigns-1-texts.ts'

const meta = {
  component: RecordSingleCampaigns1Block,
  id: 'blocks-records-campaigns-single',
  parameters: recordSingleParameters,
  tags: ['!autodocs'],
  title: 'Blocks/Records/Campaigns',
} satisfies Meta<typeof RecordSingleCampaigns1Block>

export default meta

export const RecordSingleCampaigns1: StoryObj<
  typeof RecordSingleCampaigns1Block
> = {
  ...recordActivityStory('campaign', {
    entries: campaignActivities,
    seenAt: campaignActivitySeenAt,
  }),
  args: {
    ...recordSingleArgs,
    ...campaign,
    labels: recordSingleCampaigns1Labels,
    schemas: recordSingleCampaigns1SchemasPtBr,
  },
  argTypes: { ...recordSingleArgTypes, summary: { control: false } },
  name: 'RecordSingleCampaigns1',
  render: (args) => (
    <StatefulRecordSingle
      args={{
        ...args,
        summary: (
          <CampaignWidget1
            {...campaignWidget1PtBr}
            {...campaignWidget1Args}
            pending={args.pending}
          />
        ),
      }}
      block={RecordSingleCampaigns1Block}
      record="campaign"
    />
  ),
}
