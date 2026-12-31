import type { Meta, StoryObj } from '@storybook/react-vite'
import { RecordSingleCampaign1 as RecordSingleCampaign1Block } from '@tc96/blocks/records/record-single'
import { fn } from 'storybook/test'
import { campaign as campaignNumbers } from '../../widgets/campaign-widget/fixtures/campaign-numbers.ts'
import { Amount, RecordGroupItem, StatList, Widget } from '@tc96/patterns'
import { propertyIcons } from '@tc96/primitives/lib/vocabulary'
import { Stack } from '@tc96/primitives/stack'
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
import { campaignWidget1Labels as labels } from '@tc96/locales/pt-BR/blocks/widgets/campaign-widget'
import { recordSingleCampaign1Schemas } from '@tc96/blocks/records/record-single-campaign/record-single-campaign-1'
import { withTexts } from '@tc96/core/texts'
import { recordSingleCampaign1Texts } from '@tc96/locales/pt-BR/blocks/records/record-single-campaign'

const AmountIcon = propertyIcons.amount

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
          <Widget
            density="compact"
            labels={labels}
            pending={args.pending}
            title={labels.title}
          >
            <StatList
              align="center"
              stats={[
                {
                  id: 'leads',
                  label: labels.leads,
                  value: campaignNumbers.leads,
                },
                {
                  id: 'contracts',
                  label: labels.contracts,
                  value: campaignNumbers.contracts,
                },
                {
                  id: 'conversion',
                  label: labels.conversion,
                  value: (
                    <Amount
                      format={{ maximumFractionDigits: 1, style: 'percent' }}
                      value={campaignNumbers.conversion}
                    />
                  ),
                },
              ]}
              variant="muted"
            />
            <Stack gap="1" render={<ul />}>
              {(['spend', 'costPerLead', 'costPerContract'] as const).map(
                (cost) => (
                  <li key={cost}>
                    <RecordGroupItem
                      leading={<AmountIcon />}
                      title={labels[cost]}
                      trailing={
                        <Amount
                          format={{ currency: 'BRL' }}
                          value={campaignNumbers[cost]}
                        />
                      }
                    />
                  </li>
                ),
              )}
            </Stack>
          </Widget>
        ),
      }}
      block={RecordSingleCampaign1Block}
      record="campaign"
    />
  ),
}
