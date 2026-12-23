import type { TimelineBadgeData } from '../shared/types'

/** An attachment chip under an event. */
export interface Timeline1Attachment {
  /** Identifies the attachment. */
  id: string
  /** File name shown on the chip. */
  label: string
}

/** One event of the activity timeline. */
export interface Timeline1Event {
  /** What was done, shown after the actor. */
  action: string
  /** Who did it; its initials fill the avatar. */
  actor: string
  /** Chips shown under the time. */
  attachments?: Timeline1Attachment[]
  /** Photo of the actor; without it the initials show. */
  avatarSrc?: string
  /** Identifies the event. */
  id: string
  /** Optional status badge. */
  status?: TimelineBadgeData
  /** When it happened, already formatted by the app. */
  time: string
}

/** The texts of `Timeline1`, with English defaults. */
export interface Timeline1Labels {
  /** Accessible name of the attachments list. */
  attachments: string
  /** Description of the empty state. */
  emptyDescription: string
  /** Title of the empty state. */
  emptyTitle: string
  /** Description of the error surface. */
  errorDescription: string
  /** Title of the error surface. */
  errorTitle: string
  /** Accessible name of the skeleton. */
  loading: string
  /** Text of the retry button. */
  retry: string
  /** Heading and accessible name of the section and the list. */
  title: string
}

/** Props of `Timeline1`. */
export interface Timeline1Props {
  /** Merged into the root classes. */
  className?: string
  /** Renders the error surface; wins over the empty state. */
  error?: boolean
  /**
   * The events, newest first as passed; an empty array renders the empty state.
   */
  events: Timeline1Event[]
  /** Overrides the texts of the block. */
  labels?: Partial<Timeline1Labels>
  /** Called by the retry button; without it the button is not rendered. */
  onRetry?: () => void
  /**
   * Renders the skeleton in place of the list; wins over `error` and the empty state.
   */
  pending?: boolean
}
