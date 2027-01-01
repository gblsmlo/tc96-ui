import { describe, expect, it } from 'bun:test'
import {
  FILES_PER_SHARD,
  MAX_SHARDS,
  readDependents,
  select,
  unitOf,
} from './affected-stories'

const graph = new Map([
  ['primitives/button', new Set(['patterns/list'])],
  ['patterns/list', new Set(['patterns/widgets'])],
  ['patterns/widgets', new Set(['patterns/list'])],
])
const one = () => 1

describe('unitOf', () => {
  it.each([
    ['packages/patterns/src/list/index.ts', 'patterns/list'],
    ['packages/primitives/src/components/button.tsx', 'primitives/button'],
    ['packages/primitives/src/components/gauge/ring.tsx', 'primitives/gauge'],
    ['packages/primitives/src/lib/locale.tsx', 'primitives/lib'],
    ['packages/blocks/src/data/crm/crm.tsx', 'blocks/data'],
    ['packages/locales/src/pt-BR/blocks/data/crm.ts', 'blocks/data'],
    [
      'apps/storybook/src/primitives/gauge-ring/sizes.stories.tsx',
      'stories/primitives/gauge-ring',
    ],
    ['packages/patterns/src/index.ts', undefined],
    ['docs/BLOCKS.md', undefined],
  ])('%s is in %s', (file, unit) => {
    expect(unitOf(file)).toBe(unit)
  })
})

describe('select', () => {
  it('takes the folders that import the change, through the ones between', () => {
    const { filters } = select(
      ['packages/primitives/src/components/button.tsx'],
      graph,
      one,
    )
    expect(filters).toEqual([
      'src/patterns/list/',
      'src/patterns/widgets/',
      'src/primitives/button/',
    ])
  })

  it('takes every story when the theme or the Storybook setup changes', () => {
    for (const file of [
      'packages/themes/src/presets/lemind.ts',
      'packages/locales/src/en/vocabulary.ts',
      'apps/storybook/.storybook/preview.ts',
      'bun.lock',
    ])
      expect(select([file], graph, one).filters).toEqual(['src/'])
  })

  it('selects nothing for documents and unit tests', () => {
    expect(
      select(
        ['docs/BLOCKS.md', 'packages/patterns/src/list/list.test.tsx'],
        graph,
        one,
      ),
    ).toEqual({ filters: [], files: 0, shards: 0, unmatched: [] })
  })

  it('leaves out a folder without stories and names a file no folder holds', () => {
    expect(
      select(
        [
          'packages/patterns/src/locale/texts.ts',
          'packages/patterns/src/index.ts',
        ],
        graph,
        () => 0,
      ),
    ).toEqual({
      filters: [],
      files: 0,
      shards: 0,
      unmatched: ['packages/patterns/src/index.ts'],
    })
  })

  it('splits by the number of files, up to the limit', () => {
    const shards = (files: number) =>
      select(['bun.lock'], graph, () => files).shards
    expect(shards(1)).toBe(1)
    expect(shards(FILES_PER_SHARD + 1)).toBe(2)
    expect(shards(FILES_PER_SHARD * 100)).toBe(MAX_SHARDS)
  })
})

describe('readDependents', () => {
  it('reads the folders that import another at runtime', async () => {
    const dependents = await readDependents()
    expect([...(dependents.get('patterns/properties') ?? [])]).toContain(
      'patterns/record-dialog',
    )
    expect([...(dependents.get('patterns/collection') ?? [])]).toContain(
      'patterns/activity',
    )
  })
})
