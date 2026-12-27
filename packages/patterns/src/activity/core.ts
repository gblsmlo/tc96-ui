import type { useRender } from '@base-ui/react/use-render'
import type { ComponentProps, ReactNode } from 'react'
import type { ActivityIconMap } from './lib/activity-icons'
import type {
  ActivityCommentEntry,
  ActivityCommentVariant,
  ActivityDefinition,
  ActivityEntry,
  ActivityKind,
  ActivityPerson,
  ActivityValue,
  ActivityVariant,
  ConnectorStateIdOf,
} from './lib/activity-schema'

export type { ActivityIconMap } from './lib/activity-icons'
export type {
  ActivityActionEntry,
  ActivityActor,
  ActivityCommentEntry,
  ActivityCommentVariant,
  ActivityConnectorDefinition,
  ActivityConnectorEntry,
  ActivityConnectorStateDefinition,
  ActivityDay,
  ActivityDefinition,
  ActivityEntry,
  ActivityFilterDefinition,
  ActivityFilterField,
  ActivityFilterId,
  ActivityFilterOption,
  ActivityFilterValues,
  ActivityGroupOptions,
  ActivityIconName,
  ActivityKind,
  ActivityLabels,
  ActivityPerson,
  ActivityPersonActor,
  ActivityResolvedState,
  ActivitySortDefinition,
  ActivitySortOption,
  ActivityValue,
  ActivityVariant,
  ConnectorIdOf,
  ConnectorStateIdOf,
  SortValueOf,
} from './lib/activity-schema'
export {
  activityFilterRecord,
  activityKinds,
  clearActivityFilters,
  countActiveActivityFilters,
  defaultActivityValue,
  defineActivity,
  groupActivitiesByDay,
  readActivityFilters,
  resolveActivityFilters,
  resolveConnectorState,
  setActivitySort,
} from './lib/activity-schema'

export interface ActivityProps extends ComponentProps<'section'> {
  /** Sets the surface: `"plain"` has no frame and no gutter, `"card"` is a flat muted panel. */
  variant?: ActivityVariant
}

export interface ActivityHeaderProps extends Omit<
  ComponentProps<'div'>,
  'title'
> {
  /** Actions at the end of the header, such as `ActivityFilter`. */
  children?: ReactNode
  /** Turns the title into the trigger of the `Collapsible` around the header, with a chevron before it. */
  collapsible?: boolean
  /** Renders a muted count after the title. */
  count?: ReactNode
  /** Sets the heading that names the `Activity` region. */
  title: ReactNode
}

export interface ActivityFilterProps<D extends ActivityDefinition> {
  /** Adds classes to the trigger. */
  className?: string
  /** Phosphor icons by the names the schema uses, taking precedence over the vocabulary. */
  icons?: ActivityIconMap
  /** Called with the whole next value. */
  onValueChange: (next: ActivityValue<D>) => void
  /** The people of the record, one option each in the `actor` filter. */
  people?: readonly ActivityPerson[]
  /** The activity schema; the filters, the sort and the labels come from it. */
  schema: D
  /** The whole value, as `ActivityFeed` takes it. */
  value: ActivityValue<D>
}

export interface ActivityGroupProps extends ComponentProps<'div'> {
  /** Turns the heading into a button that shows and hides the day; needs `label`. */
  collapsible?: boolean
  /** Starts a `collapsible` group open. Defaults to `true`. */
  defaultOpen?: boolean
  /** Names the day and the list, shown as a muted heading above it; without it the group has neither. */
  label?: string
}

export interface ActivityItemProps extends Omit<
  ComponentProps<'li'>,
  'content'
> {
  /** Sets the entry type, as `data-kind`. */
  kind: ActivityKind
  /** Drops the leading 4px and starts the rail 4px later, to center it on the 40px header of a `card` comment; the content then spans the trailing column. */
  framed?: boolean
  /** Fills the 32px leading track: an `Avatar`, an `IconFrame` or an input. */
  leading?: ReactNode
  /** The thread under the content, usually an `ActivityReplies`; it spans the content and trailing columns, so a reply's buttons line up with the comment's. */
  replies?: ReactNode
  /** Fills the trailing column, aligned to the first line: buttons or a menu. Without it the content spans the trailing column. */
  trailing?: ReactNode
}

export interface ActivitySentenceProps extends Omit<
  ComponentProps<'div'>,
  'title'
> {
  /** Who did it, in the foreground color. */
  actor: ReactNode
  /** Names the thing the entry is about, in the foreground color. */
  object?: ReactNode
  /** Muted word between the subject and the object. */
  preposition?: ReactNode
  /** What the verb acts on, in the foreground color. */
  subject?: ReactNode
  /** Goes at the end of the sentence, after a dot; usually an `ActivityTime`. */
  time?: ReactNode
  /** Muted verb after the actor. */
  verb?: ReactNode
}

export interface ActivityTimeProps extends Omit<
  ComponentProps<'time'>,
  'dateTime'
> {
  /** The instant, in ISO 8601; it is the `dateTime` of the element. */
  at: string
  /** The language of the text; `en-US` by default. */
  locale?: string
  /** The reference instant of the relative text. Without it the clock is read on every render and the text refreshes once a minute; a server render or a story passes it, because the two clocks differ. */
  now?: Date
  /** The IANA time zone that decides what day it is; the viewer's by default. */
  timeZone?: string
}

export interface ActivityCommentProps extends Omit<
  ComponentProps<'article'>,
  'title'
> {
  /** The buttons of the comment: in `card` they sit in the header, since the row keeps no trailing. Ignored in `plain`, where they belong to the row's `trailing`. */
  actions?: ReactNode
  /** Who wrote it. */
  actor: ReactNode
  /** The body of the comment, with its attachments. */
  children?: ReactNode
  /** Sets the surface of the comment, independent of the `Activity` variant. */
  variant?: ActivityCommentVariant
  /** Muted verb after the actor in `plain`; `card` leaves it out. */
  verb?: ReactNode
  /** Goes after the actor, usually an `ActivityTime`. */
  time?: ReactNode
}

export interface ActivityConnectorStatusProps<
  D extends ActivityDefinition,
> extends Omit<ComponentProps<'div'>, 'children'> {
  /** One line of text after the state, cut with an ellipsis and whole in `title`. */
  detail?: string
  /** The language of a state label that falls back to the vocabulary; `en-US` by default. */
  locale?: string
  /** The activity schema; the label and the tone of the state come from it. */
  schema: D
  /** The id of a state of the schema. */
  state: ConnectorStateIdOf<D>
}

export type ActivityRepliesProps = ComponentProps<'ol'>

export interface ActivityComposerQuoteProps extends ComponentProps<'div'> {
  /** The author of the quoted comment. */
  actor: ReactNode
  /** Called by the remove button; without it the quote has no button. */
  onRemove?: () => void
  /** Names the remove button; required with `onRemove`, since the pattern has no default copy. */
  removeLabel?: string
}

export interface ActivityComposerProps extends useRender.ComponentProps<'div'> {
  /** Fills the 32px leading track with the avatar of who writes. */
  leading?: ReactNode
}

export interface ActivityFeedProps<D extends ActivityDefinition> {
  /** Renders extra header actions, such as a "see all" button, at the end of the header and before the filter. */
  actions?: ReactNode
  /** Adds classes to the root. */
  className?: string
  /** Sets the surface of the comments; the schema's `comment.variant`, then `"plain"`. */
  commentVariant?: ActivityCommentVariant
  /** Shows and hides everything under the header from the title, with a chevron before it. The actions of the header stay. */
  collapsible?: boolean
  /** Lets each day be shown and hidden from its heading, every day starting open. */
  collapsibleGroups?: boolean
  /** Renders the composer after the last day, usually an `ActivityComposer`. */
  composer?: ReactNode
  /** Renders a muted count after the title. */
  count?: ReactNode
  /** Starts a `collapsible` feed open. Defaults to `true`. */
  defaultOpen?: boolean
  /** Starts the value when the feed keeps its own; the schema defaults otherwise. */
  defaultValue?: ActivityValue<D>
  /** The entries to draw, already filtered and sorted by the consumer; the pattern never does either. */
  entries: readonly ActivityEntry<D>[]
  /** Folds two or more updates in a row into one line that opens in place, named by `labels.updates`. Comments and failed connector actions never fold. */
  foldUpdates?: boolean
  /** Phosphor icons by the names the schema uses, taking precedence over the vocabulary. */
  icons?: ActivityIconMap
  /** Marks the feed busy and, without entries, draws placeholder rows. */
  loading?: boolean
  /** The language of the days, the times and the state labels; `en-US` by default. */
  locale?: string
  /** The reference instant of the days and the relative times. Without it the clock is read on every render and the feed refreshes once a minute; a server render or a story passes it, because the two clocks differ. */
  now?: Date
  /** Called by the button that marks everything as read, shown while something is unread; needs `labels.markRead`. */
  onMarkRead?: () => void
  /** Called with the whole next value when the user changes a filter or the sort. */
  onValueChange?: (next: ActivityValue<D>) => void
  /** The people of the record, one option each in the `actor` filter. */
  people?: readonly ActivityPerson[]
  /** Renders the body of a comment in place of its `body` text, for rich content and attachments. */
  renderBody?: (entry: ActivityCommentEntry) => ReactNode
  /** Renders the leading of an entry, such as a checkbox; `undefined` keeps the avatar or the icon. */
  renderLeading?: (entry: ActivityEntry<D>) => ReactNode
  /** Renders the last row of the thread of a comment, an `ActivityItem` with the field of the answer; `undefined` leaves the thread as it is. */
  renderReply?: (entry: ActivityCommentEntry) => ReactNode
  /** Renders the buttons of an entry, aligned to its first line; in a `card` comment they go to the comment header. */
  renderTrailing?: (entry: ActivityEntry<D>) => ReactNode
  /** The activity schema: labels, connectors, states, filters and sort. */
  schema: D
  /** The instant of the last visit, in ISO 8601. What came after it goes to a group named by `labels.unread`, with the count after the title. */
  seenAt?: string
  /** The IANA time zone that decides what day it is; the viewer's by default. */
  timeZone?: string
  /** The whole value; makes the feed controlled. */
  value?: ActivityValue<D>
  /** Sets the surface of the feed: `"plain"` or `"card"`. */
  variant?: ActivityVariant
  /** The id of the person who reads the feed; what they did is never unread. */
  viewerId?: string
}
