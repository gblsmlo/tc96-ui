/** Kind of a changelog entry. */
export type Timeline2ChangeType = 'fix' | 'improvement' | 'new'

/** A group of changes of one kind inside a release. */
export interface Timeline2Entry {
  /** Identifies the entry. */
  id: string
  /** The change lines. */
  items: string[]
  /** Kind of the changes; picks the badge. */
  type: Timeline2ChangeType
}

/** One release of the changelog. */
export interface Timeline2Release {
  /** Release date as an ISO calendar day; formatted with `locale`. */
  date: string
  /** The grouped changes of the release. */
  entries: Timeline2Entry[]
  /** Identifies the release. */
  id: string
  /** Version label of the release. */
  version: string
}

/** The texts of `Timeline2`, with English defaults. */
export interface Timeline2Labels {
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
  types: Record<Timeline2ChangeType, string>
}

/** Props of `Timeline2`. */
export interface Timeline2Props {
  /** Merged into the root classes. */
  className?: string
  /** Renders the error surface; wins over the empty state. */
  error?: boolean
  /** Overrides the texts of the block; `types` merges key by key. */
  labels?: Partial<Omit<Timeline2Labels, 'types'>> & {
    types?: Partial<Timeline2Labels['types']>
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
  releases: Timeline2Release[]
}
