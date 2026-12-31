import {
  recordDialogCampaigns1Labels,
  recordDialogCampaigns2Labels,
} from '@tc96/locales/pt-BR/blocks/records/record-dialog-campaigns'
import { RecordDialogForm } from '@tc96/patterns'
import { fn } from 'storybook/test'
import preview from '../../../../.storybook/preview'
import { campaignSchema } from './fixtures/record-dialog-campaigns-1.ts'
import { adSetSchema } from './fixtures/record-dialog-campaigns-2.ts'
import { adSchema } from './fixtures/record-dialog-campaigns-3.ts'
import { leadFormSchema } from './fixtures/record-dialog-campaigns-4.ts'
import {
  adSetChoices,
  leadFormChoices,
} from './fixtures/record-dialog-campaigns.ts'

/** The dialogs that create a campaign and what it holds: ad sets, ads and lead forms. */
const meta = preview.meta({
  args: {
    layout: 'row',
    onCreate: fn(),
    onOpenChange: fn(),
    open: true,
    titleAncestor: ['Campanhas', 'Revisão de consignado – Meta'],
    variant: 'plain',
  },
  component: RecordDialogForm,
  parameters: { controls: { disable: true }, layout: 'padded' },
  tags: ['!autodocs'],
  title: 'Blocks/Records/Record Dialog',
})

/** For a new campaign in three steps, where the budget asks for its amount and the destination for its page or its form. */
export const RecordDialogCampaigns1 = meta.story({
  args: {
    defaultValues: { startAt: '2026-11-18', status: 'draft' },
    options: { destinationFormId: leadFormChoices },
    schema: campaignSchema,
    titleAncestor: 'Campanhas',
    validate: ({ endAt, startAt }) =>
      endAt && startAt && endAt < startAt
        ? { endAt: recordDialogCampaigns1Labels.endBeforeStart }
        : null,
  },
  name: 'RecordDialogCampaigns1',
})

/** For a new ad set of a campaign, with a period and a budget that may stay empty. */
export const RecordDialogCampaigns2 = meta.story({
  args: {
    defaultValues: { status: 'draft' },
    schema: adSetSchema,
    validate: ({ endAt, startAt }) =>
      endAt && startAt && endAt < startAt
        ? { endAt: recordDialogCampaigns2Labels.endBeforeStart }
        : null,
  },
  name: 'RecordDialogCampaigns2',
})

/** For a new ad, inside one of the ad sets of the campaign. */
export const RecordDialogCampaigns3 = meta.story({
  args: {
    defaultValues: { status: 'draft' },
    options: { adSetId: adSetChoices },
    schema: adSchema,
  },
  name: 'RecordDialogCampaigns3',
})

/** For a lead form that a campaign starts to use, of the app, of another site or of the platform. */
export const RecordDialogCampaigns4 = meta.story({
  args: { defaultValues: { status: 'active' }, schema: leadFormSchema },
  name: 'RecordDialogCampaigns4',
})
