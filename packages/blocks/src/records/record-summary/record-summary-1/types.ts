import type { ReactNode } from 'react'
import type {
  WidgetLoadLabels,
  WidgetLoadProps,
} from '@tc96/patterns/widgets/shared/widget'
import type { BadgeProps } from '@tc96/primitives/badge'

export type RecordSummary1Accent =
  | {
      badge: { label: string; tone?: BadgeProps['variant'] }
      kind: 'badge'
    }
  | { icon: ReactNode; kind: 'icon' }
  | {
      kind: 'people'
      people: {
        /** Initials shown without an image; derived from `label` when omitted. */
        fallback?: string
        id: string
        imageUrl?: string
        label: string
      }[]
    }

export interface RecordSummary1Fact {
  accent?: RecordSummary1Accent
  id: string
  label: string
  value: string
}

/** Texts of `RecordSummary1`; every key has an English default. */
export interface RecordSummary1Labels extends WidgetLoadLabels {
  /** Text shown when there are no facts. */
  empty: string
  title: string
}

/** Props of `RecordSummary1`; `pending`, `error` and `onRetry` come from `WidgetLoadProps`. */
export interface RecordSummary1Props extends WidgetLoadProps {
  /** Extra classes merged into the root element. */
  className?: string
  /** Tiles in display order; an empty list shows `labels.empty`; each takes an optional accent: a badge, an avatar stack (`people`) or an icon. */
  facts: RecordSummary1Fact[]
  /** Texts of the block; any key left out keeps its English default. */
  labels?: Partial<RecordSummary1Labels>
}
