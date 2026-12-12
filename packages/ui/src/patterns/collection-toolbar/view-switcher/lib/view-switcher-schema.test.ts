import { describe, expect, test } from 'bun:test'
import {
  defaultViewSwitcherValue,
  defineViewSwitcher,
  formatViewSwitcherLabel,
  listViewSwitcherViews,
  resolveViewSwitcherGroups,
  restoreViewSwitcherValue,
  showsViewSwitcherSearch,
  type ViewIdOf,
  type ViewSwitcherDefinition,
} from './view-switcher-schema'

const schema = defineViewSwitcher({
  defaultView: 'all',
  groups: [
    {
      actions: ['duplicate'],
      id: 'base',
      label: 'Views',
      views: [
        { id: 'all', label: 'All people' },
        { id: 'recent', label: 'Recently contacted' },
      ],
    },
    {
      actions: ['rename', 'delete', 'update'],
      id: 'saved',
      label: 'Saved views',
    },
  ],
  labels: { empty: 'No views' },
  search: { minViews: 3 },
})

const savedViews = [
  { id: 'mine', label: 'My queue' },
  { id: 'émile', label: 'Émile' },
]

const fixedBase = defineViewSwitcher({
  ...schema,
  groups: [{ ...schema.groups[0], searchable: false }, schema.groups[1]],
})

const staticOnly = defineViewSwitcher({
  groups: [
    {
      id: 'base',
      label: 'Views',
      views: [
        { id: 'list', label: 'List' },
        { id: 'board', label: 'Board' },
      ],
    },
  ],
})

const withActions = (actions: readonly string[]) =>
  ({
    groups: [{ actions, id: 'a', label: 'A' }],
  }) as unknown as ViewSwitcherDefinition

describe('defineViewSwitcher', () => {
  test('returns the schema unchanged and survives a JSON round trip', () => {
    expect(JSON.parse(JSON.stringify(schema))).toEqual(schema)
  })

  test('types a static-only selection as the union of its view ids', () => {
    const value: ViewIdOf<typeof staticOnly> = 'board'
    // @ts-expect-error not a view of the schema
    const wrong: ViewIdOf<typeof staticOnly> = 'calendar'
    expect([value, wrong]).toHaveLength(2)
  })

  test('types the actions of a group as the named actions only', () => {
    expect(() =>
      defineViewSwitcher({
        // @ts-expect-error not a named action
        groups: [{ actions: ['archive'], id: 'a', label: 'A' }],
      }),
    ).toThrow()
  })

  const invalid: readonly [string, ViewSwitcherDefinition, string][] = [
    ['no groups', { groups: [] }, 'groups must not be empty'],
    [
      'a repeated group id',
      {
        groups: [
          { id: 'a', label: 'A' },
          { id: 'a', label: 'B' },
        ],
      },
      'duplicate group id "a"',
    ],
    [
      'a view id in two groups',
      {
        groups: [
          { id: 'a', label: 'A', views: [{ id: 'x', label: 'X' }] },
          { id: 'b', label: 'B', views: [{ id: 'x', label: 'X' }] },
        ],
      },
      'duplicate view id "x"',
    ],
    [
      'an unknown action',
      withActions(['archive']),
      'group "a" has unknown action "archive"',
    ],
    [
      'an action listed twice in a group',
      withActions(['delete', 'delete']),
      'group "a" lists action "delete" twice',
    ],
    [
      'a default that is no static view',
      {
        defaultView: 'missing',
        groups: [{ id: 'a', label: 'A', views: [{ id: 'x', label: 'X' }] }],
      },
      'defaultView "missing" is not a view',
    ],
    [
      'a negative search threshold',
      { groups: [{ id: 'a', label: 'A' }], search: { minViews: -1 } },
      'search.minViews must be a whole number from 0',
    ],
  ]

  for (const [name, definition, message] of invalid) {
    test(`throws on ${name}`, () => {
      expect(() => defineViewSwitcher(definition)).toThrow(
        `defineViewSwitcher: ${message}`,
      )
    })
  }

  test('accepts a default only a runtime group can hold', () => {
    expect(() =>
      defineViewSwitcher({
        defaultView: 'saved-1',
        groups: [{ id: 'saved', label: 'Saved' }],
      }),
    ).not.toThrow()
  })

  test('lists the same action in different groups', () => {
    expect(() =>
      defineViewSwitcher({
        groups: [
          { actions: ['delete'], id: 'a', label: 'A' },
          { actions: ['delete'], id: 'b', label: 'B' },
        ],
      }),
    ).not.toThrow()
  })
})

describe('listViewSwitcherViews', () => {
  test('lists the static views, then the runtime ones, in group order', () => {
    expect(
      listViewSwitcherViews(schema, { saved: savedViews }).map(
        (view) => view.id,
      ),
    ).toEqual(['all', 'recent', 'mine', 'émile'])
  })

  test('ignores runtime views for a group that has static ones', () => {
    expect(
      listViewSwitcherViews<ViewSwitcherDefinition>(staticOnly, {
        base: [{ id: 'extra', label: 'Extra' }],
      }).map((view) => view.id),
    ).toEqual(['list', 'board'])
  })
})

describe('showsViewSwitcherSearch', () => {
  test('is false without search in the schema', () => {
    expect(showsViewSwitcherSearch(staticOnly)).toBe(false)
  })

  test('shows once the listed views reach minViews', () => {
    expect(showsViewSwitcherSearch(schema)).toBe(false)
    expect(showsViewSwitcherSearch(schema, { saved: savedViews })).toBe(true)
  })

  test('counts only the views of searchable groups', () => {
    expect(showsViewSwitcherSearch(fixedBase, { saved: savedViews })).toBe(
      false,
    )
    expect(
      showsViewSwitcherSearch(fixedBase, {
        saved: [...savedViews, { id: 'late', label: 'Late' }],
      }),
    ).toBe(true)
  })
})

describe('resolveViewSwitcherGroups', () => {
  test('drops a runtime group with no views', () => {
    expect(resolveViewSwitcherGroups(schema).map((group) => group.id)).toEqual([
      'base',
    ])
  })

  test('keeps a loading runtime group even without views', () => {
    const groups = resolveViewSwitcherGroups(schema, {
      loading: { saved: true },
    })
    expect(groups.map((group) => [group.id, group.loading])).toEqual([
      ['base', false],
      ['saved', true],
    ])
  })

  test('filters every group by the trimmed query, ignoring case in the locale', () => {
    const groups = resolveViewSwitcherGroups(schema, {
      query: '  ÉMI ',
      views: { saved: savedViews },
    })
    expect(groups.map((group) => group.id)).toEqual(['saved'])
    expect(groups[0]?.views.map((view) => view.id)).toEqual(['émile'])
  })

  test('returns no group when nothing matches', () => {
    expect(
      resolveViewSwitcherGroups(schema, {
        query: 'zzz',
        views: { saved: savedViews },
      }),
    ).toEqual([])
  })

  test('keeps a group outside the search whole', () => {
    const groups = resolveViewSwitcherGroups(fixedBase, {
      query: 'zzz',
      views: { saved: savedViews },
    })
    expect(groups.map((group) => group.id)).toEqual(['base'])
    expect(groups[0]?.views.map((view) => view.id)).toEqual(['all', 'recent'])
  })

  test('carries the actions and the visible label flag of each group', () => {
    const [base, saved] = resolveViewSwitcherGroups(schema, {
      views: { saved: savedViews },
    })
    expect(base?.actions).toEqual(['duplicate'])
    expect(saved?.actions).toEqual(['rename', 'delete', 'update'])
    expect(base?.showLabel).toBe(false)
  })
})

describe('defaultViewSwitcherValue', () => {
  test('is defaultView when set', () => {
    expect(defaultViewSwitcherValue(schema)).toBe('all')
  })

  test('is the first static view without defaultView', () => {
    expect(defaultViewSwitcherValue(staticOnly)).toBe('list')
  })

  test('is null with runtime groups only', () => {
    expect(
      defaultViewSwitcherValue(
        defineViewSwitcher({ groups: [{ id: 'saved', label: 'Saved' }] }),
      ),
    ).toBeNull()
  })
})

describe('restoreViewSwitcherValue', () => {
  test('keeps a stored static view', () => {
    expect(restoreViewSwitcherValue(schema, 'recent')).toBe('recent')
  })

  test('keeps a stored runtime view when the runtime views list it', () => {
    expect(
      restoreViewSwitcherValue(schema, 'mine', { saved: savedViews }),
    ).toBe('mine')
  })

  test('falls back to the default for a view no longer listed', () => {
    expect(restoreViewSwitcherValue(schema, 'deleted')).toBe('all')
  })

  test('falls back to the default for anything that is not a string', () => {
    for (const stored of [undefined, null, 3, {}, ['all']]) {
      expect(restoreViewSwitcherValue(schema, stored)).toBe('all')
    }
  })
})

describe('formatViewSwitcherLabel', () => {
  test('puts the label in place of every {label}', () => {
    expect(formatViewSwitcherLabel('{label} · {label}', 'Minha fila')).toBe(
      'Minha fila · Minha fila',
    )
  })

  test('returns a text without {label} unchanged', () => {
    expect(formatViewSwitcherLabel('Atualizar view', 'Minha fila')).toBe(
      'Atualizar view',
    )
  })
})
