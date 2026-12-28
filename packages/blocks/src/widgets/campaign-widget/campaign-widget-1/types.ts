import type {
  WidgetLoadLabels,
  WidgetProps,
} from '@tc96/patterns/widgets/shared/widget'

/** The numbers of one campaign, already worked out; one left out does not show. */
export interface CampaignWidget1Numbers {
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

/** Texts of `CampaignWidget1`; every key has an English default. */
export interface CampaignWidget1Labels extends WidgetLoadLabels {
  contracts: string
  conversion: string
  costPerContract: string
  costPerLead: string
  /** Text shown when the campaign has no number. */
  empty: string
  leads: string
  spend: string
  /** Card heading; also names the card region. */
  title: string
}

/** Props of `CampaignWidget1`. */
export interface CampaignWidget1Props extends Omit<
  WidgetProps,
  'children' | 'density' | 'empty' | 'labels' | 'skeleton' | 'title'
> {
  /** ISO 4217 code of the amounts; defaults to `BRL`. */
  currency?: string
  /** Texts of the block; any key left out keeps its English default. */
  labels?: Partial<CampaignWidget1Labels>
  /** BCP 47 locale of the numbers; defaults to `en-US`. */
  locale?: string
  /** The numbers of the campaign; with none the empty text shows. */
  numbers?: CampaignWidget1Numbers
}
