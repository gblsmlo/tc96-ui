import type { AvatarStackPerson } from '@tc96/patterns/widgets/shared/avatar-stack'
import type { ReactNode } from 'react'
import type {
  CardBadgeData,
  CardLoadLabels,
  CardLoadProps,
} from '../shared/types'

export type Card1Accent =
  | { badge: CardBadgeData; kind: 'badge' }
  | { icon: ReactNode; kind: 'icon' }
  | { kind: 'people'; people: AvatarStackPerson[] }

export interface Card1Fact {
  accent?: Card1Accent
  id: string
  label: string
  value: string
}

/** Texts of `Card1`; every key has an English default. */
export interface Card1Labels extends CardLoadLabels {
  title: string
}

/** Props of `Card1`; `pending`, `error` and `onRetry` come from the shared card load state. */
export interface Card1Props extends CardLoadProps {
  /** Extra classes merged into the root element. */
  className?: string
  /** Tiles in display order; each takes an optional accent: a badge, an avatar stack (`people`) or an icon. */
  facts: Card1Fact[]
  /** Texts of the block; any key left out keeps its English default. */
  labels?: Partial<Card1Labels>
}
