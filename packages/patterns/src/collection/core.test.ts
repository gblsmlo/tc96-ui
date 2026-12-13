import { describe, expect, test } from 'bun:test'
import { existsSync, readFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'

import * as core from './core-definition'
import {
  type CollectionType,
  collectionType,
  defineCollection,
  initialCollectionState,
  nextCollectionState,
} from './core-definition'

interface Request {
  readonly id: string
  readonly title: string
  readonly status: 'open' | 'closed'
  readonly kind: string
}

const requestDefinition = {
  key: 'requests',
  record: {
    type: {} as CollectionType<Request>,
    key: 'id',
    label: 'title',
  },
  layouts: { datatable: true },
  views: { items: ['mine', 'team'] },
  columns: [{ id: 'title' }, { id: 'status' }],
  sorts: ['newest', 'oldest'],
  filters: {
    status: { options: ['open', 'closed'] },
    kind: {
      options: { by: 'view', map: { mine: ['bug', 'task'], team: ['task'] } },
    },
  },
  selection: true,
  pagination: true,
  defaults: { sort: { id: 'newest', direction: 'desc' } },
  labels: {
    columns: { title: 'Title', status: 'Status' },
    sorts: { newest: 'Newest', oldest: 'Oldest' },
    filters: { status: 'Status', kind: 'Kind' },
    views: { mine: 'Mine', team: 'Team' },
  },
} as const

function requests() {
  return defineCollection(requestDefinition)
}

const sourceRoot = dirname(import.meta.path)
const importPattern =
  /(?:import|export)\s[^'"]*?from\s*['"]([^'"]+)['"]|import\s*['"]([^'"]+)['"]|import\(\s*['"]([^'"]+)['"]\s*\)/g
const forbiddenPackages = new Set([
  'react',
  'react-dom',
  'react/jsx-runtime',
  '@phosphor-icons/react',
])

function specifiersOf(file: string): string[] {
  const source = readFileSync(file, 'utf8')
  return [...source.matchAll(importPattern)].map(
    (match) => match[1] ?? match[2] ?? match[3] ?? '',
  )
}

function resolveRelative(from: string, specifier: string): string | null {
  const base = resolve(dirname(from), specifier)
  const candidates = [
    base,
    `${base}.ts`,
    `${base}.tsx`,
    join(base, 'index.ts'),
    join(base, 'index.tsx'),
  ]
  return (
    candidates.find((path) => existsSync(path) && /\.tsx?$/.test(path)) ?? null
  )
}

function reachableFrom(entry: string) {
  const files = new Set<string>()
  const packages = new Set<string>()
  const pending = [entry]
  while (pending.length > 0) {
    const file = pending.pop() as string
    if (files.has(file)) continue
    files.add(file)
    for (const specifier of specifiersOf(file)) {
      if (specifier.startsWith('.')) {
        const target = resolveRelative(file, specifier)
        if (target) pending.push(target)
        else packages.add(`unresolved:${specifier}`)
      } else {
        packages.add(specifier)
      }
    }
  }
  return { files: [...files], packages: [...packages] }
}

describe('collection view core import graph', () => {
  const graph = reachableFrom(join(sourceRoot, 'core-definition.ts'))

  test('core-definition.ts imports no React, React DOM or icon package, directly or through any file it reaches', () => {
    const reached = graph.packages.filter(
      (name) => forbiddenPackages.has(name) || name.startsWith('react/'),
    )
    expect(reached).toEqual([])
  })

  test('core-definition.ts reaches no .tsx file', () => {
    expect(graph.files.filter((file) => file.endsWith('.tsx'))).toEqual([])
  })

  test('core-definition.ts never reaches the React-side types', () => {
    expect(
      graph.files.map((file) => file.replace(`${sourceRoot}/`, '')),
    ).not.toContain('types/parts.ts')
  })

  test('every relative import of core.ts resolves to a file', () => {
    expect(
      graph.packages.filter((name) => name.startsWith('unresolved:')),
    ).toEqual([])
  })

  test('core-definition.ts reaches no file outside its own folder but the shared layout types', () => {
    const sharedTypes = join(sourceRoot, '..', 'layout-shared', 'types')
    const outside = graph.files.filter(
      (file) =>
        !file.startsWith(`${sourceRoot}/`) &&
        !file.startsWith(`${sharedTypes}/`),
    )
    expect(outside).toEqual([])
  })
})

describe('collection view core exports', () => {
  test('exports the five runtime functions and nothing else', () => {
    expect(Object.keys(core).sort()).toEqual([
      'collectionType',
      'defineCollection',
      'extendCollection',
      'initialCollectionState',
      'nextCollectionState',
    ])
  })

  test('defineCollection returns the definition it received', () => {
    const definition = {
      key: 'one',
      record: {
        type: collectionType<Request>(),
        key: 'id',
        label: 'title',
      },
      layouts: { datatable: true },
      columns: [{ id: 'title' }],
      labels: { columns: { title: 'Title' } },
    } as const
    expect(defineCollection(definition)).toBe(definition)
  })
})

describe('collection view state through the public entry point', () => {
  test('the first state follows the definition defaults', () => {
    const state = initialCollectionState(requests())
    expect(state.layout).toBe('datatable')
    expect(state.view).toBe('mine')
    expect(state.sort).toEqual({ id: 'newest', direction: 'desc' })
    expect(state.page).toBe(1)
  })

  test('a view change drops the dependent filter and resets the page in one next state', () => {
    const start = {
      ...initialCollectionState(requests()),
      filters: { kind: 'bug', status: 'open' },
      page: 4,
    }
    const next = nextCollectionState(requests(), start, {
      type: 'view',
      view: 'team',
    })
    expect(next.view).toBe('team')
    expect(next.page).toBe(1)
    expect(next.filters).toEqual({ status: 'open' })
  })

  test('clear filters empties every filter and goes back to page 1', () => {
    const start = {
      ...initialCollectionState(requests()),
      filters: { kind: 'task', status: 'open' },
      page: 3,
    }
    const next = nextCollectionState(requests(), start, {
      type: 'clearFilters',
    })
    expect(next.filters).toEqual({})
    expect(next.page).toBe(1)
  })

  test('a change that changes nothing returns the same state object', () => {
    const start = initialCollectionState(requests())
    expect(
      nextCollectionState(requests(), start, { type: 'page', page: 1 }),
    ).toBe(start)
  })
})
