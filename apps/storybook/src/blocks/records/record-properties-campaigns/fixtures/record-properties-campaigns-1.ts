import { MegaphoneIcon, TargetIcon } from '@phosphor-icons/react'
import { recordSingleCampaign1Texts } from '@tc96/locales/pt-BR/blocks/records/record-single-campaign'
import {
  defineRecordProperties,
  type RecordPropertiesValue,
} from '@tc96/patterns'

const campaignTexts = recordSingleCampaign1Texts.properties

export const campaignSchema = defineRecordProperties({
  properties: [
    {
      id: 'status',
      icon: 'status',
      kind: 'select',
      label: campaignTexts.properties.status.label,
      options: [
        {
          appearance: { kind: 'status', value: 'backlog' },
          label: campaignTexts.properties.status.options.draft.label,
          value: 'draft',
        },
        {
          appearance: { kind: 'status', value: 'in-progress' },
          label: campaignTexts.properties.status.options.active.label,
          value: 'active',
        },
        {
          appearance: { kind: 'status', value: 'todo' },
          label: campaignTexts.properties.status.options.paused.label,
          value: 'paused',
        },
        {
          appearance: { kind: 'status', value: 'done' },
          label: campaignTexts.properties.status.options.ended.label,
          value: 'ended',
        },
        {
          appearance: { kind: 'status', value: 'canceled' },
          label: campaignTexts.properties.status.options.archived.label,
          value: 'archived',
        },
      ],
    },
    {
      id: 'platform',
      icon: 'campaign',
      kind: 'select',
      label: campaignTexts.properties.platform.label,
      options: [
        {
          label: campaignTexts.properties.platform.options.meta.label,
          value: 'meta',
        },
        {
          label: campaignTexts.properties.platform.options.google_ads.label,
          value: 'google_ads',
        },
        {
          label: campaignTexts.properties.platform.options.tiktok.label,
          value: 'tiktok',
        },
        {
          label: campaignTexts.properties.platform.options.other.label,
          value: 'other',
        },
      ],
    },
    {
      id: 'objective',
      icon: 'objective',
      kind: 'select',
      label: campaignTexts.properties.objective.label,
      options: [
        {
          label: campaignTexts.properties.objective.options.awareness.label,
          value: 'awareness',
        },
        {
          label: campaignTexts.properties.objective.options.traffic.label,
          value: 'traffic',
        },
        {
          label: campaignTexts.properties.objective.options.engagement.label,
          value: 'engagement',
        },
        {
          label: campaignTexts.properties.objective.options.leads.label,
          value: 'leads',
        },
        {
          label: campaignTexts.properties.objective.options.sales.label,
          value: 'sales',
        },
        {
          label: campaignTexts.properties.objective.options.app_promotion.label,
          value: 'app_promotion',
        },
      ],
    },
    {
      id: 'startAt',
      calendarDay: true,
      icon: 'schedule',
      kind: 'date',
      label: campaignTexts.properties.startAt.label,
    },
    {
      id: 'endAt',
      allowClear: true,
      calendarDay: true,
      icon: 'due',
      kind: 'date',
      label: campaignTexts.properties.endAt.label,
      placeholder: campaignTexts.properties.endAt.placeholder,
    },
  ],
})

export const campaignIcons = { campaign: MegaphoneIcon, objective: TargetIcon }

export const campaignValue: RecordPropertiesValue<typeof campaignSchema> = {
  endAt: '2026-12-20',
  objective: 'leads',
  platform: 'meta',
  startAt: '2026-11-03',
  status: 'active',
}
