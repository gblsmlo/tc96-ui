import type {
  CardBadgeData,
  CardLoadLabels,
  CardLoadProps,
} from '../shared/types'

export interface Card3Stat {
  id: string
  label: string
  value: number
}

export interface Card3Profile {
  availability?: CardBadgeData
  id: string
  imageUrl?: string
  name: string
  role: string
  stats: Card3Stat[]
}

/** Texts of `Card3`; every key has an English default. */
export interface Card3Labels extends CardLoadLabels {
  follow: string
  message: string
  stats: string
  title: string
}

/** Props of `Card3`; `pending`, `error` and `onRetry` come from the shared card load state. */
export interface Card3Props extends CardLoadProps {
  /** Extra classes merged into the root element. */
  className?: string
  /** Texts of the block; any key left out keeps its English default. */
  labels?: Partial<Card3Labels>
  /** Locale used to format the stat numbers. Defaults to `en-US`. */
  locale?: string
  /** Called with the profile id by the Follow button; without it the button is not rendered. */
  onFollow?: (id: string) => void
  /** Called with the profile id by the Message button; without it the button is not rendered. */
  onMessage?: (id: string) => void
  /** The profile to show; only the first three stats render. */
  profile?: Card3Profile
}
