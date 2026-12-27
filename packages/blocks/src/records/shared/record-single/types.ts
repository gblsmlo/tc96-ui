import type {
  ActivityDefinition,
  ActivityEntry,
  ActivityPerson,
  ActivityValue,
} from '@tc96/patterns/activity/core'
import type {
  PropertyIcon,
  RecordPropertiesDefinition,
  RecordPropertiesValue,
} from '@tc96/patterns/properties/core'
import type {
  RecordGroupDefinition,
  RecordGroupDisplayLabels,
  RecordGroupValue,
  RecordGroupViewLabels,
  RecordGroupViewProps,
} from '@tc96/patterns/record-group/core'
import type { RecordPropertiesProps } from '@tc96/patterns/record-properties/core'

/** What a record page draws: its properties, its groups by id and its activity. */
export interface RecordSingleSchemas {
  readonly activity: ActivityDefinition
  readonly groups: Readonly<Record<string, RecordGroupDefinition>>
  readonly properties: RecordPropertiesDefinition
}

type WidenStrings<T> = T extends string
  ? string
  : { readonly [K in keyof T]: WidenStrings<T[K]> }

type TextKey = 'allLabel' | 'currency' | 'label' | 'placeholder' | 'title'

/** The same schema with other texts: ids, kinds and option values stay, so the values keep their types. */
export type RecordSingleTranslation<T> = T extends
  boolean | number | string | undefined
  ? T
  : {
      readonly [K in keyof T]: K extends TextKey | 'labels'
        ? WidenStrings<T[K]>
        : RecordSingleTranslation<T[K]>
    }

export type RecordSingleGroupIdOf<S extends RecordSingleSchemas> = Extract<
  keyof S['groups'],
  string
>

/** The values of the groups, by group id; a missing group is empty. */
export type RecordSingleGroupsValue<S extends RecordSingleSchemas> = {
  readonly [Id in RecordSingleGroupIdOf<S>]?: RecordGroupValue<S['groups'][Id]>
}

/** Options that come from the server, by group id and then by field id. */
export type RecordSingleGroupOptions<S extends RecordSingleSchemas> = {
  readonly [Id in RecordSingleGroupIdOf<S>]?: RecordGroupViewProps<
    S['groups'][Id]
  >['options']
}

/** A command of the menu of a row of the "Now" group. */
export interface RecordSingleAttentionAction {
  /** Name of an icon, of the vocabulary or of `icons`. */
  icon?: string
  /** Identifies the command in `onAttentionAction`. */
  id: string
  label: string
}

/** One row of the "Now" group: something that waits for the user. */
export interface RecordSingleAttentionItem {
  /** What is recommended for the row, in the menu at its end; without it the row has no menu. */
  actions?: readonly RecordSingleAttentionAction[]
  /** Name of an icon, of the vocabulary or of `icons`. */
  icon?: string
  /** Identifies the row in `onAttentionSelect` and `onAttentionAction`. */
  id: string
  /** Muted text after the title, such as a date or an amount. */
  meta?: string
  /** What waits. */
  title: string
  /** Colors the icon and counts the row as pending; a row without it only informs. */
  tone?: 'danger' | 'warning'
}

/** A warning beside the name of a view and of its group in the sidebar. */
export interface RecordSingleAlert {
  label: string
  tone: 'danger' | 'warning'
}

/** The person who writes the comments. */
export interface RecordSingleViewer {
  /** The id of the person in the activity; what they did is never new to them. */
  id: string
  imageUrl?: string
  name: string
}

/** Texts every record page has, with English defaults. */
export interface RecordSingleLabels {
  /** Title of the group of what waits for the user. */
  attention: string
  /** Badge after that title, from how many rows are pending. */
  attentionCount: (count: number) => string
  /** Accessible name of the comment field. */
  comment: string
  /** Shown under the field when the app rejects the comment; the text stays in it. */
  commentError: string
  /** Placeholder of the comment field. */
  commentPlaceholder: string
  /** Accessible name of the button that sends the comment. */
  commentSubmit: string
  /** Description of the error surface. */
  errorDescription: string
  /** Title of the error surface. */
  errorTitle: string
  /** Announced while the record loads. */
  loading: string
  /** Accessible name of the button that mentions a person. */
  mention: string
  /** Name of the first tab. */
  overview: string
  /** Accessible name of the properties. */
  properties: string
  /** Placeholder of the field of an answer. */
  replyPlaceholder: string
  /** Accessible name of the reply button and of its field, from who wrote the comment. */
  replyTo: (name: string) => string
  /** Text of the retry button. */
  retry: string
  /** Text of the button that opens the page of a theme. */
  viewAll: string
  /** Accessible name of the tabs. */
  views: string
}

/** Props every record page has. */
export interface RecordSingleProps<
  S extends RecordSingleSchemas,
  Labels extends RecordSingleLabels = RecordSingleLabels,
> {
  /** The activity, in the order it was written and filtered by the app from `activityValue`. */
  activities?: readonly ActivityEntry<S['activity']>[]
  /** How many activities the record has. */
  activityCount?: number
  /** The instant of the last visit, in ISO 8601: what other people did after it goes to a group of its own. */
  activitySeenAt?: string
  /** The filters of the activity. */
  activityValue?: ActivityValue<S['activity']>
  /** What waits for the user, most urgent first; empty, the group does not show. */
  attention?: readonly RecordSingleAttentionItem[]
  /** Merged into the root classes. */
  className?: string
  /** What the record is about, under the properties. */
  description?: string
  /** Texts of the property displays, by display. */
  displayLabels?: RecordGroupDisplayLabels
  /** Renders the error surface in place of the record. */
  error?: boolean
  /** Texts every group shares; the `labels` of a group schema win. */
  groupLabels?: Partial<RecordGroupViewLabels>
  /** Options that come from the server, by group id. */
  groupOptions?: RecordSingleGroupOptions<S>
  /** The values of the groups, by group id. In `documents`, the `icon` of an item is its type: `audio`, `document` (the default), `image`, `link`, `note` or `video`. */
  groups?: RecordSingleGroupsValue<S>
  /** Adds names to the icon names the schemas and the data use. */
  icons?: Readonly<Record<string, PropertyIcon>>
  /** Overrides the texts of the page. */
  labels?: Partial<Labels>
  /** BCP 47 locale of dates and amounts. Defaults to `en-US`. */
  locale?: string
  /** Reference instant of the relative dates; the clock by default. */
  now?: Date
  /** Called by the button that marks the activity as read; without it the button is not rendered. */
  onActivityRead?: () => void
  /** Called with the whole next value when a filter of the activity changes. */
  onActivityValueChange?: (next: ActivityValue<S['activity']>) => void
  /** Called with the group, and with the type when its schema lists types; without it no group has an add button. */
  onAdd?: (group: RecordSingleGroupIdOf<S>, itemId?: string) => void
  /** Called with a row that waits and the command chosen in its menu; without it no row has a menu. */
  onAttentionAction?: (id: string, action: string) => void
  /** Called when the title of a row that waits is pressed. */
  onAttentionSelect?: (id: string) => void
  /** Sends a comment; without it the page has no comment field. A rejected promise keeps the text in the field. */
  onComment?: (body: string) => Promise<unknown> | void
  /** Called with every group, the changed one replaced; without it the fields are read-only. */
  onGroupsChange?: (
    next: RecordSingleGroupsValue<S>,
    details: {
      readonly field: string
      readonly group: RecordSingleGroupIdOf<S>
    },
  ) => void
  /** Called when the checkbox of an item changes; without it the checkboxes are read-only. */
  onItemCheckedChange?: (
    group: RecordSingleGroupIdOf<S>,
    id: string,
    checked: boolean,
  ) => void
  /** Called with an item that has no `href`; without it such an item is not a button. */
  onItemOpen?: (group: RecordSingleGroupIdOf<S>, id: string) => void
  /** Called with every property, the changed one replaced; without it they are read-only. */
  onPropertiesChange?: RecordPropertiesProps<S['properties']>['onValueChange']
  /** Answers a comment; without it no comment has a reply button. A rejected promise keeps the text in the field. */
  onReply?: (commentId: string, body: string) => Promise<unknown> | void
  /** Called by the retry button; without it the button is not rendered. */
  onRetry?: () => void
  /** The people of the record, for the filter of the activity and the mentions. */
  people?: readonly ActivityPerson[]
  /** Keeps the labels and shows a skeleton in place of every value; wins over `error`. */
  pending?: boolean
  /** The values of the properties. */
  properties?: RecordPropertiesValue<S['properties']>
  /** Options of the properties that come from the server, by property id. */
  propertyOptions?: RecordPropertiesProps<S['properties']>['options']
  /** Renders the element of an item with `href`, such as a router link. */
  renderLink?: RecordGroupViewProps['renderLink']
  /** IANA time zone of the dates; the viewer's zone by default. */
  timeZone?: string
  /** Title of the record. */
  title?: string
  /** Who writes the comments. */
  viewer?: RecordSingleViewer
}

/** Props of a record page with one page per theme. */
export interface RecordSingleViewsProps<
  S extends RecordSingleSchemas,
  View extends string,
  Labels extends RecordSingleLabels = RecordSingleLabels,
> extends RecordSingleProps<S, Labels> {
  /** A warning on the tab of a view, in place of its count. */
  alerts?: Readonly<Partial<Record<View, RecordSingleAlert>>>
  /** The total of a view, when the app sends only a part of it. */
  counts?: Readonly<Partial<Record<View, number>>>
  /** Called with the view the user asks for; the app keeps it in the address. */
  onViewChange?: (view: View) => void
  /** The latest activities, in the order they were written, for the overview, filtered by the app from `activityValue`. */
  recentActivities?: readonly ActivityEntry<S['activity']>[]
  /** The page on screen: the overview or one theme. Defaults to `overview`. */
  view?: View
}
