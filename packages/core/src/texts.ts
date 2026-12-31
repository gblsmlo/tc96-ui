/** The texts of a schema, a definition or a labels object: the same keys, with each item of a list under its `id` or `value`. */
export interface TextTree {
  readonly [key: string]: string | ((...values: never[]) => unknown) | TextTree
}

const isRecord = (value: unknown): value is Readonly<Record<string, unknown>> =>
  typeof value === 'object' &&
  value !== null &&
  Object.getPrototypeOf(value) === Object.prototype

const keyOf = (item: unknown): string | undefined => {
  if (!isRecord(item)) return undefined
  const key = item.id ?? item.value
  return key === undefined ? undefined : String(key)
}

/**
 * A schema, definition or labels object with other texts, such as the Portuguese ones of `@tc96/ui/locales/pt-BR/blocks/<entry>`.
 * A text lands by the keys of the tree and, inside a list, by the `id` or `value` of the item, so an English text that changes does not lose its translation. A single text can become a plural (`{ one, other }`) where the language needs it. What the tree leaves out stays as it is, and the source is not changed.
 */
export function withTexts<T>(source: T, texts: TextTree): T {
  return apply(source, texts) as T
}

function apply(source: unknown, texts: TextTree[string] | undefined): unknown {
  if (texts === undefined) return source
  if (typeof texts !== 'object') return texts
  if (Array.isArray(source))
    return source.map((item) => {
      const key = keyOf(item)
      return key === undefined ? item : apply(item, texts[key])
    })
  const base = isRecord(source) ? source : {}
  const result: Record<string, unknown> = { ...base }
  for (const [key, text] of Object.entries(texts))
    result[key] = apply(base[key], text)
  return result
}
