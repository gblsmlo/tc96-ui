import type { Icon } from '@phosphor-icons/react'
import type { SettingsLoadLabels, SettingsLoadProps } from '../../shared/types'

/** A delivery channel, one toggle in the row of each event. */
export interface SettingsNotificationChannel2Channel {
  /** Icon of the channel, shown alone on a narrow screen. */
  icon: Icon
  /** Identifies the channel in the callbacks. */
  id: string
  /** Name shown for the channel. */
  name: string
}

/** A notification event, one row of its category. */
export interface SettingsNotificationChannel2Event {
  /** Secondary text shown under the event. */
  description?: string
  /** Identifies the event in the callbacks. */
  id: string
  /** Name shown for the event. */
  name: string
}

/** A group of events, shown as a collapsible group. */
export interface SettingsNotificationChannel2Category {
  /** The events of the category, one row each. */
  events: SettingsNotificationChannel2Event[]
  /** Identifies the category in the callbacks. */
  id: string
  /** Name shown for the category. */
  name: string
}

/**
 * Which events reach which channels: event id, then channel id, then on or off.
 * A missing pair reads as off.
 */
export type SettingsNotificationChannel2Matrix = Record<
  string,
  Record<string, boolean>
>

/** The texts of the block; every key has an English default. */
export interface SettingsNotificationChannel2Labels extends SettingsLoadLabels {
  channel: (event: string, channel: string) => string
  channels: (event: string) => string
  description: string
  emptyDescription: string
  emptyTitle: string
  title: string
}

/** Props of SettingsNotificationChannel2. */
export interface SettingsNotificationChannel2Props extends SettingsLoadProps {
  /** The categories, one group each. An empty list shows the empty state. */
  categories: SettingsNotificationChannel2Category[]
  /** The channels, one toggle each in every row. */
  channels: SettingsNotificationChannel2Channel[]
  /** Merged into the root element's classes. */
  className?: string
  /** Overrides the English texts of the block; keys left out keep their defaults. */
  labels?: Partial<SettingsNotificationChannel2Labels>
  /** The current state of every event and channel pair. */
  matrix: SettingsNotificationChannel2Matrix
  /**
   * Called with the event id, the channel id and the next value when a channel
   * is toggled. Without it the toggles are disabled.
   */
  onChange?: (eventId: string, channelId: string, checked: boolean) => void
}
