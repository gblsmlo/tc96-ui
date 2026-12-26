import { isValidElement } from 'react'
import { ptBRDictionary } from './dictionary.ts'

/** A schema or definition of a block with its texts in Portuguese. `overrides` wins over the dictionary: its keys are an English text, or the path of one text (`texts.selectedCount.one`). */
export function toPtBr<T>(
  source: T,
  overrides: Readonly<Record<string, string>> = {},
): T {
  const translate = (value: unknown, path: string): unknown => {
    if (typeof value === 'string')
      return (
        overrides[path] ?? overrides[value] ?? ptBRDictionary[value] ?? value
      )
    if (Array.isArray(value))
      return value.map((item, index) => translate(item, `${path}.${index}`))
    if (!isPlainObject(value)) return value
    return Object.fromEntries(
      Object.entries(value).map(([key, item]) => [
        key,
        translate(item, path ? `${path}.${key}` : key),
      ]),
    )
  }

  return translate(source, '') as T
}

function isPlainObject(value: unknown): value is Record<string, unknown> {
  return (
    typeof value === 'object' &&
    value !== null &&
    !isValidElement(value) &&
    Object.getPrototypeOf(value) === Object.prototype
  )
}
