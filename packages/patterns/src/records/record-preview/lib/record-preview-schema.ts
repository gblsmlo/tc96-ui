import type {
  RecordGroupDefinition,
  RecordGroupIconName,
  RecordGroupValue,
} from '../../record-group/lib/record-group-schema'

export interface RecordPreviewGroupSection<
  G extends RecordGroupDefinition = RecordGroupDefinition,
> {
  readonly kind: 'group'
  readonly id: string
  readonly group: G
  readonly collapsible?: boolean
  readonly defaultOpen?: boolean
}

export interface RecordPreviewSlotSection {
  readonly kind: 'slot'
  readonly id: string
  /** Keeps the slot while the record loads, for a node that draws its own loading state. */
  readonly keepWhileLoading?: boolean
}

export type RecordPreviewSection =
  RecordPreviewGroupSection | RecordPreviewSlotSection

export interface RecordPreviewTabDefinition {
  readonly id: string
  readonly label: string
  readonly icon?: RecordGroupIconName
  readonly sections: readonly RecordPreviewSection[]
}

export interface RecordPreviewSchemaLabels {
  readonly close?: string
  readonly errorDescription?: string
  readonly errorTitle?: string
  readonly expand?: string
  readonly fallbackTitle?: string
  readonly more?: string
  readonly notFoundDescription?: string
  readonly notFoundTitle?: string
  readonly retry?: string
  readonly tabs?: string
}

interface RecordPreviewDefinitionBase {
  readonly labels?: RecordPreviewSchemaLabels
}

export interface RecordPreviewGroupsDefinition extends RecordPreviewDefinitionBase {
  readonly display: 'groups'
  readonly sections: readonly RecordPreviewSection[]
}

export interface RecordPreviewTabsDefinition extends RecordPreviewDefinitionBase {
  readonly display: 'tabs'
  readonly tabs: readonly RecordPreviewTabDefinition[]
}

export type RecordPreviewDefinition =
  RecordPreviewGroupsDefinition | RecordPreviewTabsDefinition

export type RecordPreviewDisplay = RecordPreviewDefinition['display']

declare const recordPreviewSchemaBrand: unique symbol

export type RecordPreviewSchema<
  D extends RecordPreviewDefinition = RecordPreviewDefinition,
> = D & { readonly [recordPreviewSchemaBrand]?: true }

type TabsOf<D> = D extends { readonly tabs: readonly (infer T)[] } ? T : never

export type RecordPreviewSectionOf<D> = D extends {
  readonly sections: readonly (infer S)[]
}
  ? S
  : TabsOf<D> extends { readonly sections: readonly (infer S)[] }
    ? S
    : never

type GroupSectionOf<D> = Extract<
  RecordPreviewSectionOf<D>,
  { readonly kind: 'group' }
>

type IdOf<T> = T extends { readonly id: infer Id extends string } ? Id : never

export type RecordPreviewGroupIdOf<D> = IdOf<GroupSectionOf<D>>

export type RecordPreviewSlotIdOf<D> = IdOf<
  Extract<RecordPreviewSectionOf<D>, { readonly kind: 'slot' }>
>

export type RecordPreviewTabIdOf<D> = IdOf<TabsOf<D>>

export type RecordPreviewGroupOf<D, Id> =
  Extract<GroupSectionOf<D>, { readonly id: Id }> extends {
    readonly group: infer G
  }
    ? G
    : never

export type RecordPreviewValue<D> = {
  readonly [S in GroupSectionOf<D> as IdOf<S>]?: S extends {
    readonly group: infer G
  }
    ? RecordGroupValue<G>
    : never
}

function fail(message: string): never {
  throw new Error(`defineRecordPreview: ${message}`)
}

function assertUnique(ids: readonly string[], what: string) {
  const seen = new Set<string>()
  for (const id of ids) {
    if (id === '') fail(`a ${what} has an empty id`)
    if (seen.has(id)) fail(`duplicate ${what} "${id}"`)
    seen.add(id)
  }
}

export function recordPreviewSections(
  schema: RecordPreviewDefinition,
): readonly RecordPreviewSection[] {
  return schema.display === 'groups'
    ? schema.sections
    : schema.tabs.flatMap((tab) => tab.sections)
}

function validate(schema: RecordPreviewDefinition) {
  if (schema.display === 'tabs') {
    if (schema.tabs.length === 0) fail('a tabs preview has no tab')
    assertUnique(
      schema.tabs.map((tab) => tab.id),
      'tab',
    )
  }
  assertUnique(
    recordPreviewSections(schema).map((section) => section.id),
    'section',
  )
}

export function defineRecordPreview<const D extends RecordPreviewDefinition>(
  schema: D,
): RecordPreviewSchema<D> {
  validate(schema)
  return schema
}
