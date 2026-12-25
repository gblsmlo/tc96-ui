import type { ComponentProps, ReactNode } from 'react'
import type {
  ActivityDefinition,
  ActivityEntry,
} from '@tc96/patterns/activity/core'
import type { WidgetExpandProps } from '@tc96/patterns/widgets/shared/expandable-list'
import type {
  WidgetLoadLabels,
  WidgetLoadProps,
} from '@tc96/patterns/widgets/shared/widget-frame'

/** Texts of `CrmWidget1`; every key has an English default. */
export interface CrmWidget1Labels extends WidgetLoadLabels {
  /** Text shown when there are no entries. */
  empty: ReactNode
  /** Accessible name of the list. Defaults to the title when it is a string, else `Activities`. */
  list?: string
}

/** Props of `CrmWidget1`. */
export interface CrmWidget1Props
  extends Omit<ComponentProps<'div'>, 'children' | 'title'>, WidgetLoadProps {
  /** Control shown at the end of the header, such as a link or a menu. */
  action?: ReactNode
  /** Collapse settings of the list. */
  expand?: WidgetExpandProps
  /** Entries in display order, newest first; `at` is an ISO 8601 instant. */
  entries: readonly ActivityEntry[]
  /** The language of the times; `en-US` by default. */
  locale?: string
  /** The reference instant of the relative times; without it, the time of the first render. */
  now?: Date
  /** Resolves the connector labels and states of the entries; none by default. */
  schema?: ActivityDefinition
  /** Card heading; also names the card region. */
  title: ReactNode
  /** The IANA time zone that decides what day it is; the viewer's by default. */
  timeZone?: string
  /** Texts of the block; any key left out keeps its English default. */
  labels?: Partial<CrmWidget1Labels>
}
