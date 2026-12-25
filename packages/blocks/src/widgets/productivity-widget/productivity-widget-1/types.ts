import { Calendar } from '@tc96/primitives/calendar'
import type { ComponentProps, ReactNode } from 'react'
import type { WidgetExpandProps } from '@tc96/patterns/widgets/shared/expandable-list'
import type {
  WidgetLoadLabels,
  WidgetLoadProps,
} from '@tc96/patterns/widgets/shared/widget-frame'

/** An event shown on a day of `ProductivityWidget1`. */
export interface AgendaEvent {
  /** Color of the event marker. Defaults to `var(--chart-1)`. */
  color?: string
  /** Calendar day of the event as `YYYY-MM-DD`. */
  date: string
  /** End time, already formatted. */
  endLabel?: ReactNode
  /** Stable key of the event. */
  id: string
  /** Start time, already formatted. */
  startLabel?: ReactNode
  /** Event name. */
  title: ReactNode
}

/** Texts of `ProductivityWidget1`; every key has an English default. */
export interface ProductivityWidget1Labels extends WidgetLoadLabels {
  /** Text shown when the selected day has no events. */
  empty: ReactNode
  /** Accessible name of the event list. */
  list: string
}

/** Props of `ProductivityWidget1`. */
export interface ProductivityWidget1Props
  extends
    Omit<ComponentProps<'div'>, 'children' | 'onSelect' | 'title'>,
    WidgetLoadProps {
  /** Control shown at the end of the header, such as a link or a menu. */
  action?: ReactNode
  /**
   * Extra props for the calendar, except the ones the widget controls (`mode`,
   * `modifiers`, `modifiersClassNames`, `onSelect` and `selected`).
   */
  calendarProps?: Omit<
    ComponentProps<typeof Calendar>,
    'mode' | 'modifiers' | 'modifiersClassNames' | 'onSelect' | 'selected'
  >
  /** Initial day when the selection is uncontrolled. Defaults to today. */
  defaultSelected?: Date
  /** Collapse settings of the event list. */
  expand?: WidgetExpandProps
  /**
   * All events; the list shows the ones of the selected day and the calendar
   * marks the days that have events.
   */
  events: readonly AgendaEvent[]
  /** Called with the day the user picks in the calendar. */
  onSelect?: (date: Date) => void
  /** Controls the selected day. */
  selected?: Date
  /** Card heading; also names the card region. */
  title: ReactNode
  /** Texts of the block; any key left out keeps its English default. */
  labels?: Partial<ProductivityWidget1Labels>
}
