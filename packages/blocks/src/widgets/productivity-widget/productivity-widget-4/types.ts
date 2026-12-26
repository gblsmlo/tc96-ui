import type { DateFormatOptions } from '@tc96/core/helpers/date'
import type { ComponentProps, ReactNode } from 'react'
import type {
  WidgetLoadLabels,
  WidgetLoadProps,
} from '@tc96/patterns/widgets/shared/widget'

/** Texts of `ProductivityWidget4`; every key has an English default. */
export interface ProductivityWidget4Labels extends WidgetLoadLabels {
  /** Accessible name of the copy button. */
  copy: string
  /** Text of the join button. */
  join: ReactNode
  /** Accessible name of the timeline. Defaults to the start and end times. */
  timeline?: string
}

/** Props of `ProductivityWidget4`. */
export interface ProductivityWidget4Props
  extends
    WidgetLoadProps,
    Omit<ComponentProps<'div'>, 'children' | 'onCopy' | 'title'>,
    DateFormatOptions {
  /** Muted text under the title, such as a countdown. */
  description?: ReactNode
  /** End of the event. The skeleton shows until it and `start` arrive. */
  end?: Date
  /** Meeting link; the join row is hidden when omitted. */
  joinHref?: string
  /** Meeting link as shown to the reader, next to the copy button. */
  joinText?: ReactNode
  /** Texts of the block; any key left out keeps its English default. */
  labels?: Partial<ProductivityWidget4Labels>
  /** Shows a live indicator before the description. Defaults to `false`. */
  live?: boolean
  /** Called with the meeting link after it is copied to the clipboard. */
  onCopy?: (href: string) => void
  /** Name or logo of the meeting provider. */
  provider?: ReactNode
  /** Start of the event. */
  start?: Date
  /** Event name; heads the card and names its region. */
  title?: ReactNode
  /** End of the timeline. Defaults to 30 minutes after `end`. */
  windowEnd?: Date
  /** Start of the timeline. Defaults to 30 minutes before `start`. */
  windowStart?: Date
}
