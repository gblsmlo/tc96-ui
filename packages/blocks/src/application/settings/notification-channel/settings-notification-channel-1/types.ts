import type { SettingsLoadLabels, SettingsLoadProps } from '../../shared/types'
/** A delivery channel, one column of the table. */
export interface SettingsNotificationChannel1Channel {
  /** Identifies the channel in the callbacks. */
  id: string
  /** Name shown for the channel. */
  name: string
}

/** A notification event, one row of the table. */
export interface SettingsNotificationChannel1Event {
  /** Secondary text shown under the event. */
  description?: string
  /** Identifies the event in the callbacks. */
  id: string
  /** Name shown for the event. */
  name: string
}

/** A group of events, shown as a tab. */
export interface SettingsNotificationChannel1Category {
  /** The events of the category, one row each. */
  events: SettingsNotificationChannel1Event[]
  /** Identifies the category in the callbacks. */
  id: string
  /** Name shown for the category. */
  name: string
}

/**
 * Which events reach which channels: event id, then channel id, then on or off.
 * A missing cell reads as off.
 */
export type SettingsNotificationChannel1Matrix = Record<
  string,
  Record<string, boolean>
>

/** The texts of the block; every key has an English default. */
export interface SettingsNotificationChannel1Labels extends SettingsLoadLabels {
  categories: string
  cell: (event: string, channel: string) => string
  description: string
  emptyDescription: string
  emptyTitle: string
  event: string
  title: string
}

/** Props of SettingsNotificationChannel1. */
export interface SettingsNotificationChannel1Props extends SettingsLoadProps {
  /** The categories, one tab each. An empty list shows the empty state. */
  categories: SettingsNotificationChannel1Category[]
  /** The channels, one column each. */
  channels: SettingsNotificationChannel1Channel[]
  /** Merged into the root element's classes. */
  className?: string
  /** Overrides the English texts of the block; keys left out keep their defaults. */
  labels?: Partial<SettingsNotificationChannel1Labels>
  /** The current state of every event and channel pair. */
  matrix: SettingsNotificationChannel1Matrix
  /**
   * Called with the event id, the channel id and the next value when a checkbox
   * is toggled. Without it the checkboxes are disabled.
   */
  onChange?: (eventId: string, channelId: string, checked: boolean) => void
}
