import type { WidgetProps } from '@tc96/patterns/widgets/shared/widget'
import type { CampaignNumbers, CampaignNumbersLabels } from '../shared/types'

export type CampaignWidget1Labels = CampaignNumbersLabels
export type CampaignWidget1Numbers = CampaignNumbers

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
