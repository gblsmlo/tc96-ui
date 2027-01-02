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
  RecordPropertyIdOf,
} from '@tc96/patterns/properties/core'
import type {
  RecordGroupDefinition,
  RecordGroupDisplayLabels,
  RecordGroupValue,
  RecordGroupViewLabels,
  RecordGroupViewProps,
} from '@tc96/patterns/records/record-group/core'
import type { RecordPropertiesProps } from '@tc96/patterns/records/record-properties/core'
import type { RichTextEditorProps } from '@tc96/patterns/rich-text-editor/rich-text-editor'
import type { RecordGroupActivityViewer } from '../record-group/record-group-activity'
import type { RecordGroupActivityLabels } from '../record-group/record-group-activity-labels'
import type { PropertyAccess } from '../record-properties/fitted-properties'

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

/** The properties the user may not see or change in one record, by id; one left out can be changed when the page has `onPropertiesChange`. */
export type RecordSinglePropertyAccess<S extends RecordSingleSchemas> = {
  readonly [Id in RecordPropertyIdOf<S['properties']>]?: PropertyAccess
}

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
  /** Counts the row as pending; a row without it only informs. */
  tone?: 'danger' | 'warning'
}

/** Texts every record page has, with English defaults. */
export interface RecordSingleLabels extends RecordGroupActivityLabels {
  /** Title of the group of what waits for the user. */
  attention: string
  /** Badge after that title, from how many rows are pending. */
  attentionCount: (count: number) => string
  /** Description of the error surface. */
  errorDescription: string
  /** Title of the error surface. */
  errorTitle: string
  /** Announced while the record loads. */
  loading: string
  /** Accessible name of the free text about the record. */
  notes: string
  /** Placeholder of that text while it is empty. */
  notesPlaceholder: string
  /** Accessible name of the properties. */
  properties: string
  /** Text of the retry button. */
  retry: string
  /** Text of the button that shows every document. */
  viewAll: string
}

/** Texts of a page whose title has the menu of the whole record, with English defaults. */
export interface RecordSingleHeadingLabels extends RecordSingleLabels {
  /** Accessible name of the menu after the title. */
  moreActions: string
}

/** A command of the menu after the title. */
export interface RecordSingleAction extends RecordSingleAttentionAction {
  /** Draws the command in the color of what cannot be undone. */
  destructive?: boolean
}

/** Who or what the record is, and the commands over the whole record. */
export interface RecordSingleHeadingProps {
  /** The photo of the person or the logo of the company; without it the initials of the title show. */
  imageUrl?: string
  /** The commands of the menu after the title, such as archive. */
  moreActions?: readonly RecordSingleAction[]
  /** Called with the chosen command; without it the menu is not rendered. */
  onMoreAction?: (id: string) => void
  /** One line under the title that tells this record from another with the same name. */
  subtitle?: string
}

/** The free text about the record and the texts of its editor, as `RichTextEditor` takes them. */
export type RecordSingleNotesValue = Partial<
  Omit<RichTextEditorProps, 'editor' | 'locale' | 'readOnly'>
>

/** The free text of a page that has it in place of `description`. */
export interface RecordSingleNotesProps {
  /** The free text about the record, under the properties: `defaultValue` is read once, so the page takes a `key` per record, and `onValueChange` gives the new text; without it the text is read-only. */
  notes?: RecordSingleNotesValue
}

/** Props every record page has. */
export interface RecordSingleProps<
  S extends RecordSingleSchemas,
  Labels extends RecordSingleLabels = RecordSingleLabels,
> {
  /** The activity loaded so far, filtered and sorted by the app from `activityValue`; in the order it was written when the schema has no sort. */
  activities?: readonly ActivityEntry<S['activity']>[]
  /** How many activities the record has. */
  activityCount?: number
  /** Whether more activities are on their way; the button that asked for them waits. */
  activityLoadingMore?: boolean
  /** The ids of the new activities already read one by one. */
  activityReadIds?: readonly string[]
  /** The instant of the last visit, in ISO 8601: what other people did after it is new, and the title counts it. */
  activitySeenAt?: string
  /** The filters, the grouping and the sort of the activity. */
  activityValue?: ActivityValue<S['activity']>
  /** The groups that show their add button when the page has `onAdd`, for what the role of the user or the state of the record allows; every group whose schema has `add` by default. */
  addableGroups?: readonly RecordSingleGroupIdOf<S>[]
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
  /** Called with the id of a new activity by the command of its menu that marks it as read; without it the command is not rendered. */
  onActivityEntryRead?: (id: string) => void
  /** Called by the button after the last activity; the app adds the next ones to `activities`. Without it, as when there are no more, the button is not rendered. */
  onActivityLoadMore?: () => void
  /** Called by the command of the header menu that marks the whole activity as read; without it the command is not rendered. */
  onActivityRead?: () => void
  /** Called with the whole next value when a filter, the grouping or the sort of the activity changes. */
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
  /** Called with the command chosen in the menu of an item, from the `actions` of the group schema, narrowed by the `actions` of the item; without it no item has a menu. */
  onItemAction?: (
    group: RecordSingleGroupIdOf<S>,
    id: string,
    action: string,
    value?: string,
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
  /** Locks or hides properties of this record one by one, such as one the record has no value for. */
  propertyAccess?: RecordSinglePropertyAccess<S>
  /** Called by the copy button of a property for the text to copy, when the value on screen is not whole, such as a masked document; a promise is awaited, and `undefined` copies the value. */
  propertyCopyText?: RecordPropertiesProps<S['properties']>['copyText']
  /** Options of the properties that come from the server, by property id. */
  propertyOptions?: RecordPropertiesProps<S['properties']>['options']
  /** Renders the element of an item with `href`, such as a router link. */
  renderLink?: RecordGroupViewProps['renderLink']
  /** IANA time zone of the dates; the viewer's zone by default. */
  timeZone?: string
  /** Title of the record. */
  title?: string
  /** Who writes the comments. */
  viewer?: RecordGroupActivityViewer
}
