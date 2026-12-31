import { campaignWidget1Labels as labels } from '@tc96/locales/pt-BR/blocks/widgets/campaign-widget'
import {
  Amount,
  RecordGroupMetric,
  RecordGroupMetrics,
  StatList,
  Widget,
} from '@tc96/patterns'
import { IconFrame } from '@tc96/primitives/icon-frame'
import { propertyIcons } from '@tc96/primitives/lib/vocabulary'
import { Skeleton } from '@tc96/primitives/skeleton'
import { Stack } from '@tc96/primitives/stack'
import { Text } from '@tc96/primitives/text'
import { fn } from 'storybook/test'
import preview from '../../../../.storybook/preview'
import { campaign, campaignControls } from './fixtures/campaign-numbers.ts'

const AmountIcon = propertyIcons.amount

/** What one campaign brought and what it cost, for the page of the campaign. */
const meta = preview.meta({
  args: {
    density: 'compact',
    labels,
    onRetry: fn(),
    skeleton: (
      <Stack gap="3">
        <Skeleton className="h-18 w-full" />
        <Skeleton className="h-8 w-full" />
        <Skeleton className="h-8 w-full" />
        <Skeleton className="h-8 w-full" />
      </Stack>
    ),
    title: labels.title,
  },
  component: Widget,
  decorators: [
    (Story) => (
      <div className="mx-auto w-full max-w-sm">
        <Story />
      </div>
    ),
  ],
  parameters: { controls: campaignControls, layout: 'padded' },
  title: 'Blocks/Widgets/Campaign',
})

/** For reading the result first, in one strip, and the costs under it. */
export const CampaignWidget1 = meta.story({
  args: {
    children: (
      <>
        <StatList
          align="center"
          stats={[
            { id: 'leads', label: labels.leads, value: campaign.leads },
            {
              id: 'contracts',
              label: labels.contracts,
              value: campaign.contracts,
            },
            {
              id: 'conversion',
              label: labels.conversion,
              value: (
                <Amount
                  format={{ maximumFractionDigits: 1, style: 'percent' }}
                  value={campaign.conversion}
                />
              ),
            },
          ]}
          variant="muted"
        />
        <Stack className="divide-y divide-dashed" gap="0" render={<dl />}>
          <Stack
            align="center"
            className="py-3 first:pt-0 last:pb-0"
            direction="row"
            gap="3"
          >
            <Stack
              align="center"
              className="min-w-0 flex-1"
              direction="row"
              gap="3"
              render={<dt />}
            >
              <IconFrame shape="rounded" size="xs">
                <AmountIcon />
              </IconFrame>
              <Text size="sm" truncate>
                {labels.spend}
              </Text>
            </Stack>
            <Text render={<dd />} size="sm" weight="medium">
              <Amount format={{ currency: 'BRL' }} value={campaign.spend} />
            </Text>
          </Stack>
          <Stack
            align="center"
            className="py-3 first:pt-0 last:pb-0"
            direction="row"
            gap="3"
          >
            <Stack
              align="center"
              className="min-w-0 flex-1"
              direction="row"
              gap="3"
              render={<dt />}
            >
              <IconFrame shape="rounded" size="xs">
                <AmountIcon />
              </IconFrame>
              <Text size="sm" truncate>
                {labels.costPerLead}
              </Text>
            </Stack>
            <Text render={<dd />} size="sm" weight="medium">
              <Amount
                format={{ currency: 'BRL' }}
                value={campaign.costPerLead}
              />
            </Text>
          </Stack>
          <Stack
            align="center"
            className="py-3 first:pt-0 last:pb-0"
            direction="row"
            gap="3"
          >
            <Stack
              align="center"
              className="min-w-0 flex-1"
              direction="row"
              gap="3"
              render={<dt />}
            >
              <IconFrame shape="rounded" size="xs">
                <AmountIcon />
              </IconFrame>
              <Text size="sm" truncate>
                {labels.costPerContract}
              </Text>
            </Stack>
            <Text render={<dd />} size="sm" weight="medium">
              <Amount
                format={{ currency: 'BRL' }}
                value={campaign.costPerContract}
              />
            </Text>
          </Stack>
        </Stack>
      </>
    ),
  },
  name: 'CampaignWidget1',
})

/** For comparing the numbers with the same weight, one tile each. */
export const CampaignWidget2 = meta.story({
  args: {
    children: (
      <RecordGroupMetrics>
        <RecordGroupMetric
          icon={propertyIcons.client}
          label={labels.leads}
          value={campaign.leads}
        />
        <RecordGroupMetric
          icon={propertyIcons.contract}
          label={labels.contracts}
          value={campaign.contracts}
        />
        <RecordGroupMetric
          icon={propertyIcons.phase}
          label={labels.conversion}
          value={
            <Amount
              format={{ maximumFractionDigits: 1, style: 'percent' }}
              value={campaign.conversion}
            />
          }
        />
        <RecordGroupMetric
          icon={AmountIcon}
          label={labels.spend}
          value={<Amount format={{ currency: 'BRL' }} value={campaign.spend} />}
        />
        <RecordGroupMetric
          icon={AmountIcon}
          label={labels.costPerLead}
          value={
            <Amount format={{ currency: 'BRL' }} value={campaign.costPerLead} />
          }
        />
        <RecordGroupMetric
          icon={AmountIcon}
          label={labels.costPerContract}
          value={
            <Amount
              format={{ currency: 'BRL' }}
              value={campaign.costPerContract}
            />
          }
        />
      </RecordGroupMetrics>
    ),
    skeleton: (
      <RecordGroupMetrics>
        <Skeleton className="h-20 w-full" />
        <Skeleton className="h-20 w-full" />
        <Skeleton className="h-20 w-full" />
        <Skeleton className="h-20 w-full" />
        <Skeleton className="h-20 w-full" />
        <Skeleton className="h-20 w-full" />
      </RecordGroupMetrics>
    ),
  },
  name: 'CampaignWidget2',
})
