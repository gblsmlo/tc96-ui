import type { ComponentProps, ReactNode } from 'react'
import type {
  ActivityDefinition,
  ActivityEntry,
} from '@tc96/patterns/activity/core'
import type { WidgetExpandProps } from '../../shared/expandable-list'
import type {
  WidgetLoadLabels,
  WidgetLoadProps,
} from '@tc96/patterns/widgets/shared/widget'
import type { WidgetPerson } from '../../shared/types'

/** A tag shown under the contact name. */
export interface ContactTag {
  /** Stable key of the tag. */
  id: string
  /** Tag text. */
  label: ReactNode
}

/** Texts of `CrmWidget2`; every key has an English default. */
export interface CrmWidget2Labels extends WidgetLoadLabels {
  /** Title of the activity section. */
  activities: string
  /** Label of the email button. Defaults to the name of the property in the locale. */
  email?: string
  /** Text shown when `entries` is empty. */
  empty: ReactNode
  /** Label of the phone button. */
  phone: string
  /** Label of the WhatsApp button. */
  whatsapp: string
}

/** Props of `CrmWidget2`. */
export interface CrmWidget2Props
  extends Omit<ComponentProps<'div'>, 'children' | 'title'>, WidgetLoadProps {
  /** Control shown beside the contact, such as a menu. */
  action?: ReactNode
  /** Company name shown after the job title. */
  company?: ReactNode
  /** E-mail address; adds a `mailto:` button. */
  email?: string
  /** Collapse settings of the activity list. */
  expand?: WidgetExpandProps
  /**
   * Recent activity of the contact, with `at` as an ISO 8601 instant; the
   * section is hidden when omitted and shows the empty text when it is `[]`.
   */
  entries?: readonly ActivityEntry[]
  /** The language of the activity times. Defaults to the one of `LocaleProvider`, or `en-US`. */
  locale?: string
  /** The reference instant of the relative times; without it, the time of the first render. */
  now?: Date
  /** The contact; its label is the card title. The skeleton shows until it arrives. */
  person?: WidgetPerson
  /** Phone number; adds a `tel:` button. */
  phone?: string
  /** Job title shown under the name. */
  jobTitle?: ReactNode
  /** Resolves the connector labels and states of the entries; none by default. */
  schema?: ActivityDefinition
  /** Tags shown under the name. */
  tags?: readonly ContactTag[]
  /** The IANA time zone that decides what day it is; the viewer's by default. */
  timeZone?: string
  /**
   * Phone number for WhatsApp; adds a button that opens `wa.me` in a new tab.
   */
  whatsapp?: string
  /** Texts of the block; any key left out keeps its English default. */
  labels?: Partial<CrmWidget2Labels>
}
