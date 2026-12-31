import {
  Campaigns3,
  type Campaigns3Props,
  type MarketingCampaign,
} from '@tc96/blocks/data/campaigns/campaigns-3'
import {
  RecordDialogCampaigns1,
  type RecordDialogCampaigns1Values,
} from '@tc96/blocks/records/record-dialog'
import { RecordPreview1 } from '@tc96/blocks/records/record-preview'
import { formatAmount } from '@tc96/core/helpers/format'
import { useState } from 'react'
import { leadFormChoices } from '../../../records/record-dialog-campaigns/fixtures/record-dialog-campaigns.ts'
import { recordPreviewArgs } from '../../../records/record-preview/record-preview-story.tsx'
import type { CollectionScreenAction } from '../../shared/collection-resource.ts'
import {
  type CollectionCreateDialog,
  CollectionScreen,
} from '../../shared/collection-screen.tsx'
import { marketingCampaignsResource } from './campaigns-api.ts'
import { marketingCampaigns } from './campaigns-3.ts'
import {
  recordDialogCampaigns1Labels,
  recordDialogCampaigns1Texts,
} from '@tc96/locales/pt-BR/blocks/records/record-dialog-campaigns'
import { recordDialogCampaigns1Schema } from '@tc96/blocks/records/record-dialog-campaigns/record-dialog-campaigns-1'
import { withTexts } from '@tc96/core/texts'
import { recordPreview1CampaignSchema } from '@tc96/blocks/records/record-preview/record-preview-1'
import { recordPreview1CampaignTexts } from '@tc96/locales/pt-BR/blocks/records/record-preview'

const recordPreview1CampaignSchemaPtBr = withTexts(
  recordPreview1CampaignSchema,
  recordPreview1CampaignTexts,
)

const today = '2026-11-18'

const campaignOf = (
  values: RecordDialogCampaigns1Values,
): MarketingCampaign => ({
  budget:
    values.budgetPeriod && values.budgetCents
      ? { amountCents: values.budgetCents, period: values.budgetPeriod }
      : null,
  code: values.code ?? '',
  contracts: 0,
  endAt: values.endAt,
  id: `nova-${crypto.randomUUID()}`,
  leads: 0,
  name: values.title,
  objective: values.objective ?? 'leads',
  platform: values.platform ?? 'other',
  startAt: values.startAt ?? today,
  status: values.status ?? 'draft',
})

const createCampaign = ({
  add,
  onOpenChange,
  open,
}: CollectionCreateDialog) => (
  <RecordDialogCampaigns1
    labels={recordDialogCampaigns1Labels}
    schema={withTexts(
      recordDialogCampaigns1Schema,
      recordDialogCampaigns1Texts,
    )}
    defaultValues={{ startAt: today, status: 'draft' }}
    locale="pt-BR"
    onCreate={(values) => add(campaignOf(values))}
    onOpenChange={onOpenChange}
    open={open}
    options={{ destinationFormId: leadFormChoices }}
    titleAncestor="Campanhas"
    today={today}
  />
)

const percent = (ratio: number) =>
  formatAmount(ratio, {
    locale: 'pt-BR',
    maximumFractionDigits: 1,
    style: 'percent',
  })

const previewValueOf = (campaign: MarketingCampaign) => {
  const { budget, code, contracts, leads } = campaign
  const { endAt, objective, platform, startAt, status } = campaign
  return {
    budget: {
      budgetCents: budget?.amountCents,
      budgetPeriod: budget?.period ?? null,
    },
    campaign: { endAt, objective, platform, startAt, status },
    destination: {
      destinationKind: 'landing_page',
      destinationUrl: `https://exemplo.com.br/${code}`,
    },
    details: { code },
    info: { createdAt: `${startAt}T12:00:00.000Z`, id: campaign.id },
    metrics:
      leads > 0
        ? {
            contracts: { value: contracts },
            conversion: { value: percent(contracts / leads) },
            leads: { value: leads },
          }
        : {},
  } as const
}

type Campaigns3ScreenProps = Pick<Campaigns3Props, 'onAction' | 'onStateChange'>

/** The list with the dialog that creates a campaign and the preview a row opens. */
export function Campaigns3Screen({
  onAction,
  ...props
}: Readonly<Campaigns3ScreenProps>) {
  const [openId, setOpenId] = useState<string | null>(null)
  const opened = marketingCampaigns.find(({ id }) => id === openId)

  return (
    <>
      <CollectionScreen
        {...props}
        block={Campaigns3}
        create={createCampaign}
        locale="pt-BR"
        onAction={(action: CollectionScreenAction) => {
          if (action.type === 'open') setOpenId(action.id ?? null)
          if (action.type === 'run' && action.action === 'open')
            setOpenId(action.ids?.[0] ?? null)
          onAction?.(action as Parameters<NonNullable<typeof onAction>>[0])
        }}
        resource={marketingCampaignsResource}
      />
      {opened ? (
        <RecordPreview1
          {...recordPreviewArgs}
          locale="pt-BR"
          onExpand={undefined}
          onOpenChange={(open) => setOpenId(open ? opened.id : null)}
          onValueChange={undefined}
          schema={recordPreview1CampaignSchemaPtBr}
          title={opened.name}
          value={previewValueOf(opened)}
        />
      ) : null}
    </>
  )
}
