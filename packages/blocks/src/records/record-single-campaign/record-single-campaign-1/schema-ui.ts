import { defineRecordGroup } from '@tc96/patterns/records/record-group/core'
import {
  campaignBudgetRecordGroupSchema,
  campaignDestinationRecordGroupSchema,
  campaignDetailsRecordGroupSchema,
} from '../../shared/record-group/campaign-schema-ui'
import { campaignRecordPropertiesSchema } from '../../shared/record-properties/campaign-schema-ui'
import { infoRecordGroupSchema } from '../../shared/record-group/fields/info-schema-ui'
import { emailActivitySchema } from '../../shared/record-single/schemas'

export const recordSingleCampaign1Schemas = {
  activity: emailActivitySchema,
  groups: {
    budget: campaignBudgetRecordGroupSchema,
    destination: campaignDestinationRecordGroupSchema,
    details: campaignDetailsRecordGroupSchema,
    record: infoRecordGroupSchema,
    structure: defineRecordGroup({
      actions: [
        { icon: 'edit', id: 'edit', label: 'Edit' },
        { icon: 'duplicate', id: 'duplicate', label: 'Duplicate' },
        { icon: 'activate', id: 'activate', label: 'Activate' },
        { icon: 'pause', id: 'pause', label: 'Pause' },
        { destructive: true, icon: 'archive', id: 'archive', label: 'Archive' },
      ],
      add: {
        items: [
          { id: 'adSet', label: 'New ad set' },
          { id: 'ad', label: 'New ad' },
          { id: 'form', label: 'New form' },
        ],
      },
      display: 'list',
      icon: 'ad',
      iconVariant: 'plain',
      labels: {
        add: 'Add ad set, ad or form',
        empty: 'No ad sets or forms yet',
        itemEmpty: 'No ads yet',
        loading: 'Loading structure',
      },
      title: 'Structure',
    }),
  },
  properties: campaignRecordPropertiesSchema,
}

export type RecordSingleCampaign1Schemas = typeof recordSingleCampaign1Schemas
