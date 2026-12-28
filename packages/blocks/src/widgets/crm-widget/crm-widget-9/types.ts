import type { WidgetStat } from '@tc96/patterns/widgets/shared/stat-list'
import type {
  WidgetLoadLabels,
  WidgetProps,
} from '@tc96/patterns/widgets/shared/widget'
import type { CardBadgeData } from '../../shared/types'

/** How the opportunity ended. */
export type CrmWidget9Outcome = 'lost' | 'won'

/** One open stage of the pipeline. */
export interface CrmWidget9Stage {
  /** Stable key of the stage. */
  id: string
  /** Stage name. */
  label: string
}

export type CrmWidget9Stat = WidgetStat

/** Texts of `CrmWidget9`; every key has an English default. */
export interface CrmWidget9Labels extends WidgetLoadLabels {
  /** Text of the button that moves the opportunity, from the name of the next stage. */
  advance: (stage: string) => string
  /** Text shown when the pipeline has no stage. */
  empty: string
  /** Badge of a lost opportunity. */
  lost: string
  /** Where the current stage is in the pipeline, such as `Stage 2 of 4`. */
  position: (index: number, total: number) => string
  /** Accessible name of the bar of stages. */
  stages: string
  /** Text of the button of the last stage. */
  win: string
  /** Badge of a won opportunity. */
  won: string
}

/** Props of `CrmWidget9`. */
export interface CrmWidget9Props extends Omit<
  WidgetProps,
  'action' | 'children' | 'density' | 'empty' | 'labels' | 'skeleton' | 'title'
> {
  /** Badge in the top corner while the opportunity is open, for what needs attention, such as a late close. Its tone defaults to `warning`. */
  alert?: CardBadgeData
  /** Texts of the block; any key left out keeps its English default. */
  labels?: Partial<CrmWidget9Labels>
  /** Called with the id of the next stage; without it the button is not rendered. */
  onAdvance?: (stage: string) => void
  /** Called by the button of the last stage; without it the button is not rendered. */
  onWin?: () => void
  /** How the opportunity ended; the badge of the result takes the place of `alert` and the button leaves. */
  outcome?: CrmWidget9Outcome
  /** The id of the current stage, or of the one where the opportunity ended. */
  stage: string
  /** The open stages, in pipeline order; won and lost are not stages. */
  stages: readonly CrmWidget9Stage[]
  /** Figures under the bar, already formatted, such as the days in the stage. */
  stats?: readonly CrmWidget9Stat[]
  /** Card heading; also names the card region. */
  title: string
}
