import type { WidgetProps } from '@tc96/patterns/widgets/shared/widget'
import type { CampaignNumbers, CampaignNumbersLabels } from '../shared/types'

export type CampaignWidget2Labels = CampaignNumbersLabels
export type CampaignWidget2Numbers = CampaignNumbers

/** Props of `CampaignWidget2`. */
export interface CampaignWidget2Props extends Omit<
  WidgetProps,
  'children' | 'density' | 'empty' | 'labels' | 'skeleton' | 'title'
> {
  /** ISO 4217 code of the amounts; defaults to `BRL`. */
  currency?: string
  /** Texts of the block; any key left out keeps its English default. */
  labels?: Partial<CampaignWidget2Labels>
  /** BCP 47 locale of the numbers; defaults to `en-US`. */
  locale?: string
  /** The numbers of the campaign; with none the empty text shows. */
  numbers?: CampaignWidget2Numbers
}
