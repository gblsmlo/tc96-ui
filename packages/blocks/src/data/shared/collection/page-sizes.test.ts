import { Glob } from 'bun'
import { expect, test } from 'bun:test'
import { join, resolve } from 'node:path'
import type { CollectionDefinition } from '@tc96/patterns/collection/core'

const dataFolder = resolve(import.meta.dir, '../..')

const isDefinition = (value: unknown): value is CollectionDefinition =>
  typeof value === 'object' &&
  value !== null &&
  'layouts' in value &&
  'columns' in value

test('a data definition pages by 10, 20 or 50 from 20, and one with a gallery by 12, 24 or 48 from 12, whole rows of four cards', async () => {
  const standard = { pageSize: 20, pageSizes: [10, 20, 50] }
  const gallery = { pageSize: 12, pageSizes: [12, 24, 48] }
  const found: Record<string, unknown> = {}
  const expected: Record<string, unknown> = {}
  for (const file of new Glob('**/*-definition.ts').scanSync(dataFolder)) {
    const exported: Record<string, unknown> = await import(
      join(dataFolder, file)
    )
    for (const [name, value] of Object.entries(exported))
      if (isDefinition(value)) {
        found[name] = {
          pageSize: value.defaults?.pageSize,
          pageSizes: value.pageSizes,
        }
        expected[name] = value.layouts.gallery ? gallery : standard
      }
  }
  expect(Object.keys(found).length).toBeGreaterThan(20)
  expect(found).toEqual(expected)
})
