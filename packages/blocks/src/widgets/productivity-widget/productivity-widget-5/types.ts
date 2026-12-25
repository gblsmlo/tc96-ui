import type { TimeOfDayOptions } from '@tc96/core/helpers/time'
import type { ComponentProps, ReactNode } from 'react'
import type {
  WidgetLoadLabels,
  WidgetLoadProps,
} from '@tc96/patterns/widgets/shared/widget-frame'

/** A clock shown in `ProductivityWidget5`. */
export interface WorldClock {
  /** Stable key of the clock. */
  id: string
  /** Place name. */
  label: ReactNode
  /** Secondary text, such as the offset or the day. */
  meta?: ReactNode
  /** IANA time zone of the place. */
  timeZone: string
}

/** Texts of `ProductivityWidget5`; every key has an English default. */
export interface ProductivityWidget5Labels extends WidgetLoadLabels {
  /** Text shown when there are no clocks. */
  empty: ReactNode
  /** Accessible name of the card. */
  title: string
}

/** Props of `ProductivityWidget5`. */
export interface ProductivityWidget5Props
  extends
    WidgetLoadProps,
    Omit<ComponentProps<'div'>, 'children' | 'title'>,
    Omit<TimeOfDayOptions, 'timeZone'> {
  /** Clocks in display order. */
  clocks: readonly WorldClock[]
  /** Instant every clock shows; the clocks update every second when omitted. */
  now?: Date
  /** Shows the seconds. Defaults to `true`. */
  showSeconds?: boolean
  /** Texts of the block; any key left out keeps its English default. */
  labels?: Partial<ProductivityWidget5Labels>
}
