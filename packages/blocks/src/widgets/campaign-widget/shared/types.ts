import type { WidgetLoadLabels } from '@tc96/patterns/widgets/shared/widget'

/** The numbers of one campaign, already worked out; one left out does not show. */
export interface CampaignNumbers {
  /** How many contracts were signed. */
  contracts?: number
  /** Share of the leads that signed, from 0 to 1. */
  conversion?: number
  /** Amount spent for each signed contract, in integer cents. */
  costPerContractCents?: number
  /** Amount spent for each lead, in integer cents. */
  costPerLeadCents?: number
  /** How many leads came in. */
  leads?: number
  /** Amount spent, in integer cents. */
  spendCents?: number
}

/** Texts of a campaign widget; every key has an English default. */
export interface CampaignNumbersLabels extends WidgetLoadLabels {
  contracts: string
  conversion: string
  costPerContract: string
  costPerLead: string
  /** Text shown when the campaign has no number. */
  empty: string
  leads: string
  spend: string
  /** Heading; also names the region. */
  title: string
}
