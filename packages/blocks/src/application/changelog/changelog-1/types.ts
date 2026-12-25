/** Kind of a changelog entry. */
export type Changelog1ChangeType = 'fix' | 'improvement' | 'new'

/** A group of changes of one kind inside a release. */
export interface Changelog1Entry {
  /** Identifies the entry. */
  id: string
  /** The change lines. */
  items: string[]
  /** Kind of the changes; picks the badge. */
  type: Changelog1ChangeType
}

/** One release of the changelog. */
export interface Changelog1Release {
  /** Release date as an ISO calendar day; formatted with `locale`. */
  date: string
  /** The grouped changes of the release. */
  entries: Changelog1Entry[]
  /** Identifies the release. */
  id: string
  /** Version label of the release. */
  version: string
}

/** The texts of `Changelog1`, with English defaults. */
export interface Changelog1Labels {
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
  /** Badge text of each change kind. */
  types: Record<Changelog1ChangeType, string>
}

/** Props of `Changelog1`. */
export interface Changelog1Props {
  /** Merged into the root classes. */
  className?: string
  /** Renders the error surface; wins over the empty state. */
  error?: boolean
  /** Overrides the texts of the block; `types` merges key by key. */
  labels?: Partial<Omit<Changelog1Labels, 'types'>> & {
    types?: Partial<Changelog1Labels['types']>
  }
  /** Locale used to format the release dates. */
  locale?: string
  /** Called by the retry button; without it the button is not rendered. */
  onRetry?: () => void
  /**
   * Renders the skeleton in place of the list; wins over `error` and the empty state.
   */
  pending?: boolean
  /**
   * The releases, in the order shown; an empty array renders the empty state.
   */
  releases: Changelog1Release[]
}
