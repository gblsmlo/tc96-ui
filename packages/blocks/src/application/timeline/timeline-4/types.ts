import type { TimelineBadgeData } from '../shared/types'

/** The person behind an entry. */
export interface Timeline4Actor {
  /** Photo; without it the initials show. */
  image?: string
  /** Name of the actor. */
  name: string
}

/** One entry of the activity feed. */
export interface Timeline4Entry {
  /** Who did it. */
  actor: Timeline4Actor
  /** Optional status badge. */
  badge?: TimelineBadgeData
  /** Identifies the entry. */
  id: string
  /** When it happened, already formatted by the app. */
  time: string
  /** What happened. */
  title: string
}

/** The texts of `Timeline4`, with English defaults. */
export interface Timeline4Labels {
  /** Accessible name of the close button; without it the name is "Close". */
  close?: string
  /** Description under the sheet title. */
  description: string
  /** Description of the empty state. */
  emptyDescription: string
  /** Title of the empty state. */
  emptyTitle: string
  /** Description of the error surface. */
  errorDescription: string
  /** Title of the error surface. */
  errorTitle: string
  /** Accessible name of the feed list. */
  feed: string
  /** Accessible name of the skeleton. */
  loading: string
  /** Text of the retry button. */
  retry: string
  /** Title of the sheet. */
  title: string
  /** Text of the button that opens the sheet. */
  trigger: string
}

/** Props of `Timeline4`. */
export interface Timeline4Props {
  /** Merged into the trigger button classes. */
  className?: string
  /** The feed entries; an empty array renders the empty state. */
  entries: Timeline4Entry[]
  /** Renders the error surface; wins over the empty state. */
  error?: boolean
  /** Overrides the texts of the block. */
  labels?: Partial<Timeline4Labels>
  /** Called when the sheet asks to open or close. */
  onOpenChange: (open: boolean) => void
  /** Called by the retry button; without it the button is not rendered. */
  onRetry?: () => void
  /** Whether the sheet is open. */
  open: boolean
  /**
   * Renders the skeleton in place of the feed; wins over `error` and the empty state.
   */
  pending?: boolean
}
