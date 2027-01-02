import { describe, expect, it } from 'bun:test'
import { existsSync } from 'node:fs'
import path from 'node:path'
import {
  hasBunTests,
  isScope,
  parseBunTest,
  parseVitestSummary,
  readScopes,
  resolveScope,
  storyDirs,
} from './test-scope'

const root = path.resolve(import.meta.dir, '..')
const scopes = readScopes()

describe('scopes.json', () => {
  for (const name of Object.keys(scopes)) {
    it(`${name} points at existing paths`, () => {
      const scope = resolveScope(scopes, name)
      for (const dir of [...scope.bun, ...scope.lint])
        expect(existsSync(path.join(root, dir))).toBe(true)
      for (const dir of scope.stories)
        expect(existsSync(path.join(root, 'apps/storybook', dir))).toBe(true)
      for (const file of Object.values(scope.watch ?? {}))
        expect(existsSync(path.join(root, file))).toBe(true)
      for (const dep of scope.dependents)
        expect(isScope(scopes, dep)).toBe(true)
    })
  }

  it('adds the dependents story folders with --deps', () => {
    expect(storyDirs(scopes, 'collection', false)).toEqual([
      'src/patterns/collection/',
    ])
    expect(storyDirs(scopes, 'collection', true)).toContain(
      'src/patterns/kanban/',
    )
  })

  it('follows dependents of dependents with --deps', () => {
    expect(storyDirs(scopes, 'editable', true)).toEqual([
      'src/patterns/editable/',
      'src/patterns/properties/',
      'src/patterns/checklist/',
    ])
  })

  it('stops on a dependency cycle', () => {
    const cycle = { a: { dependents: ['b'] }, b: { dependents: ['a'] } }
    expect(storyDirs(cycle, 'a', true)).toEqual([])
  })
})

describe('derived scopes', () => {
  it('derives a pattern folder that scopes.json does not list', () => {
    expect(resolveScope(scopes, 'records/record-dialog')).toEqual({
      bun: ['packages/patterns/src/records/record-dialog'],
      stories: ['src/patterns/records/record-dialog/'],
      lint: [
        'packages/patterns/src/records/record-dialog',
        'apps/storybook/src/patterns/records/record-dialog',
      ],
      dependents: [],
    })
  })

  it('derives a block and a pattern sub-folder', () => {
    expect(resolveScope(scopes, 'blocks/data/crm').stories).toEqual([
      'src/blocks/data/crm/',
    ])
    expect(resolveScope(scopes, 'properties/display/date').bun).toEqual([
      'packages/patterns/src/properties/display/date',
    ])
    expect(resolveScope(scopes, 'properties/display/date').stories).toEqual([
      'src/patterns/properties/usage/date/',
    ])
  })

  it('derives a primitive without the ones that start with its name', () => {
    expect(resolveScope(scopes, 'primitives/input')).toEqual({
      bun: [],
      stories: ['src/primitives/input/'],
      lint: [
        'packages/primitives/src/components/input.tsx',
        'apps/storybook/src/primitives/input',
      ],
      dependents: [],
    })
  })

  it('derives a primitive that is a folder, with only its code', () => {
    expect(resolveScope(scopes, 'primitives/text').lint).toEqual([
      'packages/primitives/src/components/text/index.ts',
      'packages/primitives/src/components/text/text.tsx',
      'apps/storybook/src/primitives/text',
    ])
  })

  it('derives stories with no primitive of their name', () => {
    expect(resolveScope(scopes, 'primitives/gauge-ring')).toEqual({
      bun: [],
      stories: ['src/primitives/gauge-ring/'],
      lint: ['apps/storybook/src/primitives/gauge-ring'],
      dependents: [],
    })
  })

  it('derives a primitive with no stories', () => {
    const scope = resolveScope(scopes, 'primitives/locale')
    expect(scope.stories).toEqual([])
    expect(scope.lint).toEqual(['packages/primitives/src/lib/locale.ts'])
  })

  it('rejects a name that is not a primitive', () => {
    for (const name of ['', 'nope', 'collection', '../patterns/collection'])
      expect(isScope(scopes, `primitives/${name}`)).toBe(false)
  })

  it('rejects a folder that is not a pattern', () => {
    expect(isScope(scopes, 'nope')).toBe(false)
  })

  it('tells whether a scope has bun tests', () => {
    expect(hasBunTests(['packages/patterns/src/collection'])).toBe(true)
    expect(hasBunTests(['packages/patterns/src/collection-pagination'])).toBe(
      false,
    )
  })
})

describe('parsers', () => {
  it('reads the bun test summary', () => {
    expect(
      parseBunTest(' 12 pass\n 1 fail\nRan 13 tests across 4 files. [1.20s]'),
    ).toEqual({ tests: 13, files: 4, passed: 12, failed: 1, skipped: 0 })
  })

  it('reads the vitest summary', () => {
    const output =
      ' Test Files  3 passed (3)\n      Tests  20 passed | 2 skipped (22)\n'
    expect(parseVitestSummary(output)).toEqual({
      files: 3,
      tests: 22,
      passed: 20,
      failed: 0,
      skipped: 2,
    })
  })
})
