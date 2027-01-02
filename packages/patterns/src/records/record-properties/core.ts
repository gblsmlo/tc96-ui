import type { ReactNode } from 'react'
import type {
  RecordPropertyDisplayLabels,
  RecordPropertyIconMap,
  RecordPropertyRawValue,
} from '../../properties/composition/record-property-value/record-property-value'
import type { PersonPropertyOption } from '../../properties/display/person/person-property'
import type {
  RecordPropertiesChangeDetails,
  RecordPropertiesDefinition,
  RecordPropertiesValue,
  RecordProperty,
  RecordPropertyIdOf,
  RecordPropertyRuntimeIdOf,
} from '../../properties/lib/record-properties-schema'

export type RecordPropertiesVariant = 'badge' | 'plain'

export interface RecordPropertiesLabels {
  /** Names the skeleton of a pending value, from the property label. */
  loadingValue: (label: string) => string
}

export interface RecordPropertiesRenderContext {
  /** The property of the schema the row shows. */
  property: RecordProperty
  /** Its current value. */
  value: RecordPropertyRawValue
  /** Emits the next value of the property through `onValueChange`. */
  onValueChange: (value: RecordPropertyRawValue) => void
}

export interface RecordPropertiesProps<
  S extends RecordPropertiesDefinition = RecordPropertiesDefinition,
> {
  /** Accessible name of the properties group. */
  ariaLabel?: string
  /** Extra classes for the root. */
  className?: string
  /** Called by the copy button of a `copyable` property for the text to copy, when the value on screen is not whole, such as a masked document; a promise is awaited, and `undefined` copies the value. */
  copyText?: (id: RecordPropertyIdOf<S>) => string | Promise<string> | undefined
  /** Texts of the displays, by display. */
  displayLabels?: RecordPropertyDisplayLabels
  /** Adds names to the icon names the vocabulary resolves. */
  icons?: RecordPropertyIconMap
  /** Shows each property's icon before its label; with `variant="badge"` only when the badge has no icon of its own. Defaults to `true`. */
  labelIcons?: boolean
  /** Overrides for the default English labels. */
  labels?: Partial<RecordPropertiesLabels>
  /** Shows a skeleton in place of every value, or of the values of the ids set to true. */
  loading?: boolean | Readonly<Partial<Record<RecordPropertyIdOf<S>, boolean>>>
  /** BCP 47 locale of the dates. */
  locale?: string
  /** Options that come from the server, by property id; they win over the options of the schema. */
  options?: Readonly<
    Partial<
      Record<RecordPropertyRuntimeIdOf<S>, readonly PersonPropertyOption[]>
    >
  >
  /** Renders every value read-only; a missing `onValueChange` does the same. */
  readOnly?: boolean
  /** Replaces the display of a property, by id. */
  render?: {
    readonly [Id in S['properties'][number]['id']]?: (
      context: RecordPropertiesRenderContext,
    ) => ReactNode
  }
  /** The properties to list, in order, built with `defineRecordProperties`. */
  schema: S
  /** IANA time zone of the dates; the viewer's zone by default. */
  timeZone?: string
  /** The record's values; missing, every property is empty. */
  value?: RecordPropertiesValue<S>
  /** How the values render. Defaults to `plain`. */
  variant?: RecordPropertiesVariant
  /** Called with the whole value, the changed property replaced, and its id. */
  onValueChange?: (
    next: RecordPropertiesValue<S>,
    details: RecordPropertiesChangeDetails<RecordPropertyIdOf<S>>,
  ) => void
}
