type Tree = Readonly<Record<string, unknown>>

const isTree = (value: unknown): value is Tree =>
  typeof value === 'object' && value !== null

/** Every text of a language by its path, such as `patterns.kanban.color`; a list counts by position. */
export function textsByPath(
  source: unknown,
  path = '',
  into: Map<string, unknown> = new Map(),
): Map<string, unknown> {
  if (isTree(source))
    for (const [key, value] of Object.entries(source))
      textsByPath(value, path ? `${path}.${key}` : key, into)
  else into.set(path, source)
  return into
}

/** What a text says: itself, or what a function returns for sample values. */
export function sampleOf(text: unknown): string {
  if (typeof text !== 'function') return String(text)
  return [
    ['Alfa', 'Beta', 'Gama'],
    [2, 2, 2],
    [1, 1, 1],
  ]
    .map((values) => {
      try {
        return String(text(...values))
      } catch {
        return ''
      }
    })
    .join(' | ')
}

export const placeholdersOf = (text: string): readonly string[] =>
  [...text.matchAll(/\{(\w+)\}/g)].map(([, name = '']) => name).sort()

const textKeys = new Set([
  'allLabel',
  'description',
  'empty',
  'future',
  'invalid',
  'label',
  'nextLabel',
  'noValue',
  'one',
  'other',
  'placeholder',
  'progressLabel',
  'range',
  'required',
  'title',
])

const textGroups = new Set(['labels', 'texts'])

/** `record` of a definition has the names of the fields that identify and title a record, not texts. */
const namesFields = (key: string, value: unknown) =>
  key === 'record' && isTree(value) && 'key' in value

/** The texts a schema or a definition of a block shows, as the tree `withTexts` takes: each item of a list goes under its `id` or `value`. */
export function textsOf(source: unknown, inTexts = false): Tree {
  const items: readonly (readonly [string, unknown])[] = Array.isArray(source)
    ? source.map((item) => [String(item?.id ?? item?.value), item] as const)
    : isTree(source) && Object.getPrototypeOf(source) === Object.prototype
      ? Object.entries(source)
      : []
  return Object.fromEntries(
    items.flatMap(([key, value]): [string, unknown][] => {
      if (namesFields(key, value)) return []
      if (typeof value === 'string' || typeof value === 'function')
        return value !== '' && (inTexts || textKeys.has(key))
          ? [[key, value]]
          : []
      const texts = textsOf(value, inTexts || textGroups.has(key))
      return Object.keys(texts).length > 0 ? [[key, texts]] : []
    }),
  )
}
