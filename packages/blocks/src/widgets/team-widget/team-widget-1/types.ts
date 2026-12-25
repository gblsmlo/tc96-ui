import type {
  WidgetLoadLabels,
  WidgetLoadProps,
} from '@tc96/patterns/widgets/shared/widget-frame'
import type { CardBadgeData } from '../../shared/types'

export interface TeamWidget1Stat {
  id: string
  label: string
  value: number
}

export interface TeamWidget1Profile {
  availability?: CardBadgeData
  id: string
  imageUrl?: string
  name: string
  role: string
  stats: TeamWidget1Stat[]
}

/** Texts of `TeamWidget1`; every key has an English default. */
export interface TeamWidget1Labels extends WidgetLoadLabels {
  follow: string
  message: string
  stats: string
  title: string
}

/** Props of `TeamWidget1`; `pending`, `error` and `onRetry` come from `WidgetLoadProps`. */
export interface TeamWidget1Props extends WidgetLoadProps {
  /** Extra classes merged into the root element. */
  className?: string
  /** Texts of the block; any key left out keeps its English default. */
  labels?: Partial<TeamWidget1Labels>
  /** Locale used to format the stat numbers. Defaults to `en-US`. */
  locale?: string
  /** Called with the profile id by the Follow button; without it the button is not rendered. */
  onFollow?: (id: string) => void
  /** Called with the profile id by the Message button; without it the button is not rendered. */
  onMessage?: (id: string) => void
  /** The profile to show; only the first three stats render. */
  profile?: TeamWidget1Profile
}
