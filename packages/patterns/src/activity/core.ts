import type { useRender } from '@base-ui/react/use-render'
import type { IconModule } from '@thesvg/icons'
import type { ComponentProps, ReactNode } from 'react'
import type { RecordGroupActionMenuItem } from '../records/record-group/core'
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
  ConnectorIdOf,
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
  ActivityGroupBy,
  ActivityGroupByDefinition,
  ActivityGroupByOption,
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
  /** Sets the surface: `"plain"` has no frame and no gutter, `"card"` is the surface of a `Card`. */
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
  /** Renders a count in a neutral badge after the title. */
  count?: ReactNode
  /** Sets the heading that names the `Activity` region. */
  title: ReactNode
}

export interface ActivityFilterProps<D extends ActivityDefinition> {
  /** Adds classes to the trigger. */
  className?: string
  /** Phosphor icons by the names the schema uses, taking precedence over the vocabulary. */
  icons?: ActivityIconMap
  /** Adds the command that marks everything as read, before the one that clears the filters; needs `labels.markRead`. */
  onMarkRead?: () => void
  /** Called with the whole next value. */
  onValueChange: (next: ActivityValue<D>) => void
  /** The people of the record, one option each in the `actor` filter. */
  people?: readonly ActivityPerson[]
  /** The activity schema; the filters, the grouping, the sort and the labels come from it. */
  schema: D
  /** How many entries are new; the command that marks them as read is disabled at `0`, the default. */
  unreadCount?: number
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
  /** The icon of the row, drawn in a 24px rounded `IconFrame`. */
  icon?: ReactNode
  /** Who acted, drawn as a 24px `Avatar` in place of the icon: the photo, or the initials without one. */
  person?: Pick<ActivityPerson, 'imageUrl' | 'label'>
  /** The thread under the content, usually an `ActivityReplies`; it spans the content and trailing columns, so a reply's menu lines up with the comment's. */
  replies?: ReactNode
  /** Fills the trailing column, aligned to the first line: one menu with the commands of the row. Without it the content spans the trailing column. */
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
  /** The menu of the comment: in `card` it sits in the header, since the row keeps no trailing. Ignored in `plain`, where it belongs to the row's `trailing`. */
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
  /** Fills the 24px leading track with the avatar of who writes, an `<Avatar size="sm">`. */
  leading?: ReactNode
}

export interface ActivityEntryActionDetails {
  /** The button of the menu, to return the focus to it. */
  trigger: HTMLElement | null
  /** The option chosen, for a command with `options`. */
  value?: string
}

/** The brand of a connector, an `@thesvg/icons` module; only its `svg` is read. */
export type ActivityBrand = Pick<IconModule, 'svg'>

export type ActivityBrandMap<D extends ActivityDefinition> = Readonly<
  Partial<Record<ConnectorIdOf<D>, ActivityBrand>>
>

export interface ActivityFeedProps<D extends ActivityDefinition> {
  /** Renders extra header actions at the end of the header and before the filter. A button that shows more goes in `footer`. */
  actions?: ReactNode
  /** The brands of the connectors by their id, drawn in the frame of their rows; a connector without one keeps its `icon`. */
  brands?: ActivityBrandMap<D>
  /** Adds classes to the root. */
  className?: string
  /** Sets the surface of the comments; the schema's `comment.variant`, then `"plain"`. */
  commentVariant?: ActivityCommentVariant
  /** Shows and hides everything under the header from the title, with a chevron before it. The actions of the header stay. */
  collapsible?: boolean
  /** Lets each group be shown and hidden from its heading, every group starting open. */
  collapsibleGroups?: boolean
  /** Renders the composer after the last day, usually an `ActivityComposer`. */
  composer?: ReactNode
  /** Renders a count in a neutral badge after the title, hidden while `loading`. */
  count?: ReactNode
  /** Starts a `collapsible` feed open. Defaults to `true`. */
  defaultOpen?: boolean
  /** Starts the value when the feed keeps its own; the schema defaults otherwise. */
  defaultValue?: ActivityValue<D>
  /** The entries to draw, already filtered and sorted by the consumer; the pattern never does either. */
  entries: readonly ActivityEntry<D>[]
  /** Lists the commands of an entry, drawn as one `…` menu at the end of its first line, or in the header of a `card` comment; needs `onEntryAction` and `labels.entryActions`. */
  entryActions?: (
    entry: ActivityEntry<D>,
  ) => readonly RecordGroupActionMenuItem[] | undefined
  /** Folds two or more updates in a row into one line that opens in place, named by `labels.updates`. Comments, failed connector actions and the ones with a `body` never fold. */
  foldUpdates?: boolean
  /** Renders content after the last entry and before the composer, such as a "see all" button; it hides with the entries and while `loading`. */
  footer?: ReactNode
  /** Phosphor icons by the names the schema uses, taking precedence over the vocabulary. */
  icons?: ActivityIconMap
  /** Marks the feed busy and, without entries, draws placeholder rows. */
  loading?: boolean
  /** The language of the days, the times and the state labels; `en-US` by default. */
  locale?: string
  /** The reference instant of the days and the relative times. Without it the clock is read on every render and the feed refreshes once a minute; a server render or a story passes it, because the two clocks differ. */
  now?: Date
  /** Called with the entry and the id of the command chosen in its menu. */
  onEntryAction?: (
    entry: ActivityEntry<D>,
    actionId: string,
    details: ActivityEntryActionDetails,
  ) => void
  /** Called with a new entry by the command that marks it as read, the last of its `…` menu before the destructive ones; needs `labels.markEntryRead` and `labels.entryActions`. */
  onMarkEntryRead?: (entry: ActivityEntry<D>) => void
  /** Called by the command of the header menu that marks everything as read; needs `labels.markRead`. */
  onMarkRead?: () => void
  /** Called with the whole next value when the user changes a filter, the grouping or the sort. */
  onValueChange?: (next: ActivityValue<D>) => void
  /** The people of the record, one option each in the `actor` filter. */
  people?: readonly ActivityPerson[]
  /** The ids of the entries after `seenAt` that were read one by one. */
  readIds?: readonly string[]
  /** Renders the body of a comment in place of its `body` text, for rich content and attachments. */
  renderBody?: (entry: ActivityCommentEntry) => ReactNode
  /** Renders the last row of the thread of a comment, an `ActivityItem` with the field of the answer; `undefined` leaves the thread as it is. */
  renderReply?: (entry: ActivityCommentEntry) => ReactNode
  /** The activity schema: labels, connectors, states, filters, grouping and sort. */
  schema: D
  /** The instant of the last visit, in ISO 8601. How many entries came after it is a badge after the title, named by `labels.unreadCount`. */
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
