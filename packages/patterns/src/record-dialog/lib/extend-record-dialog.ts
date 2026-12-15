import {
  defineRecordDialog,
  type RecordDialogDefinition,
  type RecordDialogGroup,
  type RecordDialogHeadlineFields,
  type RecordDialogProperty,
  type RecordDialogSchema,
  type RecordDialogTexts,
} from './record-dialog-schema'

type DistributiveOmit<T, K extends PropertyKey> = T extends unknown
  ? Omit<T, K>
  : never

export type RecordDialogPropertyPatch = Partial<
  DistributiveOmit<RecordDialogProperty, 'id' | 'kind'>
>

export interface RecordDialogExtension<
  A extends readonly RecordDialogProperty[] = readonly RecordDialogProperty[],
  R extends string = string,
> {
  readonly add?: { readonly properties?: A }
  readonly change?: {
    readonly defaults?: readonly string[]
    readonly groups?: readonly RecordDialogGroup[]
    readonly headline?: Partial<RecordDialogHeadlineFields>
    readonly properties?: { readonly [id: string]: RecordDialogPropertyPatch }
    readonly texts?: Partial<RecordDialogTexts>
  }
  readonly remove?: { readonly properties?: readonly R[] }
}

type WithChangeableText<P> = P extends unknown
  ? Omit<P, 'label' | 'placeholder'> & {
      readonly label: string
      readonly placeholder?: string
    }
  : never

type HeadlineOf<D> = D extends { readonly headline: RecordDialogHeadlineFields }
  ? { readonly headline: RecordDialogHeadlineFields }
  : Record<never, never>

export type RecordDialogExtended<
  D extends RecordDialogDefinition,
  A extends readonly RecordDialogProperty[],
  R extends string,
> = RecordDialogSchema<
  Omit<D, 'defaults' | 'headline' | 'properties' | 'texts'> &
    HeadlineOf<D> & {
      readonly defaults: readonly string[]
      readonly properties: readonly (
        | WithChangeableText<
            Exclude<D['properties'][number], { readonly id: R }>
          >
        | A[number]
      )[]
      readonly texts: RecordDialogTexts
    }
>

function groupsAfter(
  groups: readonly RecordDialogGroup[] | undefined,
  removed: ReadonlySet<string>,
  added: readonly RecordDialogProperty[] | undefined,
): readonly RecordDialogGroup[] | undefined {
  if (!groups) return undefined
  const kept = groups
    .map((group) => ({
      ...group,
      properties: group.properties.filter((id) => !removed.has(id)),
    }))
    .filter((group) => group.properties.length > 0)
  const last = kept.at(-1)
  if (!last || !added?.length) return kept
  return [
    ...kept.slice(0, -1),
    {
      ...last,
      properties: [...last.properties, ...added.map((property) => property.id)],
    },
  ]
}

export function extendRecordDialog<
  const D extends RecordDialogDefinition,
  const A extends readonly RecordDialogProperty[] = readonly [],
  const R extends string = never,
>(
  schema: D,
  extension: RecordDialogExtension<A, R>,
): RecordDialogExtended<D, A, R> {
  const { add, change, remove } = extension
  const removed = new Set<string>(remove?.properties ?? [])
  const ids = new Set(schema.properties.map((property) => property.id))
  for (const id of removed) {
    if (!ids.has(id)) {
      throw new Error(`extendRecordDialog: remove "${id}" is not a property`)
    }
  }
  for (const id of Object.keys(change?.properties ?? {})) {
    if (!ids.has(id) || removed.has(id)) {
      throw new Error(`extendRecordDialog: change "${id}" is not a property`)
    }
  }
  const properties = [
    ...schema.properties
      .filter((property) => !removed.has(property.id))
      .map((property) => {
        const patch = change?.properties?.[property.id]
        return patch ? { ...property, ...patch } : property
      }),
    ...(add?.properties ?? []),
  ] as readonly RecordDialogProperty[]
  const headline =
    schema.headline && change?.headline
      ? { ...schema.headline, ...change.headline }
      : schema.headline
  const groups =
    change?.groups ?? groupsAfter(schema.groups, removed, add?.properties)
  return defineRecordDialog({
    ...schema,
    ...(headline ? { headline } : {}),
    ...(groups ? { groups } : {}),
    defaults:
      change?.defaults ?? schema.defaults.filter((id) => !removed.has(id)),
    properties,
    texts: { ...schema.texts, ...change?.texts },
  }) as unknown as RecordDialogExtended<D, A, R>
}
