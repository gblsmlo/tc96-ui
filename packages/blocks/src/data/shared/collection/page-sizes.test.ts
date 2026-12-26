import { Glob } from 'bun'
import { expect, test } from 'bun:test'
import { join, resolve } from 'node:path'
import type { CollectionDefinition } from '@tc96/patterns/collection/core'

const dataFolder = resolve(import.meta.dir, '../..')

/** The gallery fills its rows of four with multiples of 12, and the subtotals of the regions are those of the whole list. */
const exceptions: Readonly<Record<string, unknown>> = {
  documents2Definition: { pageSize: 12, pageSizes: [12, 24, 48] },
  revenue2Definition: { pageSize: undefined, pageSizes: undefined },
}

const isDefinition = (value: unknown): value is CollectionDefinition =>
  typeof value === 'object' &&
  value !== null &&
  'layouts' in value &&
  'columns' in value

test('every data definition offers 10, 20 or 50 rows per page and starts at 20', async () => {
  const found: Record<string, unknown> = {}
  for (const file of new Glob('**/*-definition.ts').scanSync(dataFolder)) {
    const exported: Record<string, unknown> = await import(
      join(dataFolder, file)
    )
    for (const [name, value] of Object.entries(exported))
      if (isDefinition(value))
        found[name] = {
          pageSize: value.defaults?.pageSize,
          pageSizes: value.pageSizes,
        }
  }
  const standard = { pageSize: 20, pageSizes: [10, 20, 50] }
  expect(Object.keys(found).length).toBeGreaterThan(30)
  expect(found).toEqual(
    Object.fromEntries(
      Object.keys(found).map((name) => [name, exceptions[name] ?? standard]),
    ),
  )
})
