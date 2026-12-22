import { PulseIcon } from '@phosphor-icons/react'
import { defineCollectionParts } from '@tc96/patterns/collection/parts'
import {
  MarketingCampaignCell,
  MarketingConversionsCell,
  MarketingCpaCell,
  MarketingNewBuyersCell,
  MarketingRoasCell,
  MarketingSpendCell,
  MarketingStatusCell,
  MarketingTrendCell,
} from './marketing-cells'
import { marketing1Definition } from './marketing-1-definition'
import { createMarketingFormat } from './marketing-format'
import { MarketingExportButton, MarketingSearch } from './marketing-slots'
import type { MarketingPartsOptions } from './types'

export const marketing1Parts = defineCollectionParts<
  typeof marketing1Definition,
  MarketingPartsOptions
>(marketing1Definition, {
  cells: {
    campaign: MarketingCampaignCell,
    status: MarketingStatusCell,
    spend: MarketingSpendCell,
    conversions: MarketingConversionsCell,
    trend: MarketingTrendCell,
    cpa: MarketingCpaCell,
    roas: MarketingRoasCell,
    newBuyers: MarketingNewBuyersCell,
  },
  icons: { status: PulseIcon },
  slots: { toolbarEnd: MarketingExportButton, toolbarStart: MarketingSearch },
  options: { format: createMarketingFormat('BRL', 'pt-BR') },
})
