import { describe, expect, test } from 'bun:test'
import {
  clearViewSettingsFilters,
  countActiveFilters,
  defaultViewSettingsValue,
  defineViewSettings,
  isViewSettingsModified,
  type JsonValue,
  resetViewSettings,
  resolveViewSettingsLayout,
  restoreViewSettings,
  snapshotViewSettings,
  type ViewSettingsMigrations,
  type ViewSettingsValue,
} from './view-settings-schema'

const schema = defineViewSettings({
  version: 2,
  modes: [
    { value: 'list', label: 'List' },
    { value: 'kanban', label: 'Kanban' },
  ],
  sections: [
    {
      id: 'organize',
      label: 'Organize',
      items: [
        {
          id: 'groupBy',
          kind: 'single',
          label: 'Group by',
          options: [
            { value: 'none', label: 'No grouping' },
            { value: 'priority', label: 'Priority' },
            { value: 'status', label: 'Status' },
            { value: 'assignee', label: 'Assignee' },
          ],
        },
        {
          id: 'sort',
          kind: 'single',
          label: 'Sort',
          options: [
            { value: 'due-asc', label: 'Due, soonest' },
            { value: 'due-desc', label: 'Due, latest' },
          ],
        },
      ],
    },
    {
      id: 'filter',
      label: 'Filter',
      items: [
        {
          id: 'status',
          kind: 'single',
          label: 'Status',
          allLabel: 'All',
          countsAsFilter: true,
          options: [
            { value: 'open', label: 'Open' },
            { value: 'closed', label: 'Closed' },
          ],
        },
        {
          id: 'tags',
          kind: 'multi',
          label: 'Tags',
          allLabel: 'All tags',
          countsAsFilter: true,
        },
        {
          id: 'scope',
          kind: 'multi',
          label: 'Scope',
          countsAsFilter: true,
          options: [
            { value: 'a', label: 'A' },
            { value: 'b', label: 'B' },
            { value: 'c', label: 'C' },
          ],
        },
        {
          id: 'archived',
          kind: 'toggle',
          label: 'Archived',
          countsAsFilter: true,
        },
      ],
    },
    {
      id: 'view',
      label: 'View',
      items: [{ id: 'subtasks', kind: 'toggle', label: 'Show subtasks' }],
    },
  ],
  fields: {
    id: 'columns',
    label: 'Display',
    fields: [
      { id: 'title', label: 'Title' },
      { id: 'status', label: 'Status' },
      { id: 'due', label: 'Due' },
    ],
  },
  layouts: [
    {
      layout: 'kanban',
      sections: ['filter', 'organize'],
      items: {
        groupBy: { options: ['priority', 'status'], label: 'Columns' },
        archived: { hidden: true },
      },
      fields: ['title', 'status'],
      defaults: { groupBy: 'status' },
    },
  ],
  defaults: {
    mode: 'list',
    layouts: {
      list: {
        groupBy: 'none',
        sort: 'due-asc',
        status: null,
        tags: [],
        scope: ['a', 'b'],
        archived: false,
        subtasks: false,
        columns: ['title', 'status', 'due'],
      },
      kanban: {
        groupBy: 'priority',
        sort: 'due-asc',
        status: null,
        tags: [],
        scope: ['a', 'b'],
        archived: false,
        subtasks: false,
        columns: ['title', 'status'],
      },
    },
  },
})

type Value = ViewSettingsValue<typeof schema>
type Mode = 'list' | 'kanban'

const pristine: Value = defaultViewSettingsValue(schema)

function patch(
  value: Value,
  mode: Mode,
  changes: Partial<Value['layouts']['list']>,
): Value {
  return {
    ...value,
    layouts: {
      ...value.layouts,
      [mode]: { ...value.layouts[mode], ...changes },
    },
  }
}

function withMode(value: Value, mode: Mode): Value {
  return { ...value, mode }
}

const flat = defineViewSettings({
  version: 3,
  sections: [
    {
      id: 'main',
      label: 'Main',
      items: [
        {
          id: 'order',
          kind: 'single',
          label: 'Order',
          options: [
            { value: 'asc', label: 'Ascending' },
            { value: 'desc', label: 'Descending' },
          ],
        },
        { id: 'closed', kind: 'toggle', label: 'Closed', countsAsFilter: true },
      ],
    },
  ],
  fields: {
    id: 'columns',
    label: 'Columns',
    fields: [
      { id: 'title', label: 'Title' },
      { id: 'due', label: 'Due' },
    ],
  },
  defaults: { order: 'asc', closed: false, columns: ['title', 'due'] },
})

function isObject(
  value: JsonValue | undefined,
): value is { readonly [key: string]: JsonValue } {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

function defineUnchecked(input: unknown): unknown {
  return Reflect.apply(defineViewSettings, undefined, [input])
}

function minimal(
  changes: Record<string, unknown> = {},
): Record<string, unknown> {
  return {
    version: 1,
    modes: [
      { value: 'list', label: 'List' },
      { value: 'board', label: 'Board' },
    ],
    sections: [
      {
        id: 'main',
        label: 'Main',
        items: [
          {
            id: 'a',
            kind: 'single',
            label: 'A',
            options: [
              { value: 'x', label: 'X' },
              { value: 'y', label: 'Y' },
            ],
          },
        ],
      },
    ],
    fields: { id: 'cols', label: 'Cols', fields: [{ id: 'f', label: 'F' }] },
    defaults: {
      mode: 'list',
      layouts: {
        list: { a: 'x', cols: ['f'] },
        board: { a: 'x', cols: ['f'] },
      },
    },
    ...changes,
  }
}

describe('schema as data', () => {
  test('survives a JSON round trip unchanged', () => {
    expect(JSON.parse(JSON.stringify(schema))).toEqual(schema)
    expect(JSON.parse(JSON.stringify(flat))).toEqual(flat)
  })

  test('infers literal ids and option values in the value type', () => {
    const groupBy: 'none' | 'priority' | 'status' | 'assignee' =
      schema.defaults.layouts.list.groupBy
    const status: 'open' | 'closed' | null = schema.defaults.layouts.list.status
    const tags: readonly string[] = schema.defaults.layouts.list.tags
    const columns: readonly ('title' | 'status' | 'due')[] =
      schema.defaults.layouts.list.columns
    const mode: Mode = schema.defaults.mode
    expect([groupBy, status, tags, columns, mode]).toBeArray()
  })

  test('rejects wrong shapes at the type level', () => {
    expect(() =>
      defineViewSettings({
        version: 1,
        sections: [
          {
            id: 's',
            label: 'S',
            items: [{ id: 'a', kind: 'toggle', label: 'A' }],
          },
        ],
        // @ts-expect-error the key of item "a" is missing and "extra" is not an item
        defaults: { extra: true },
      }),
    ).toThrow()
  })

  test('rejects a default outside the options at the type level', () => {
    expect(() =>
      defineViewSettings({
        version: 1,
        sections: [
          {
            id: 's',
            label: 'S',
            items: [
              {
                id: 'a',
                kind: 'single',
                label: 'A',
                options: [{ value: 'x', label: 'X' }],
              },
            ],
          },
        ],
        // @ts-expect-error "z" is not an option of "a"
        defaults: { a: 'z' },
      }),
    ).toThrow()
  })

  test('rejects a layout that cites a missing mode at the type level', () => {
    expect(() =>
      defineViewSettings({
        version: 1,
        modes: [{ value: 'list', label: 'List' }],
        sections: [{ id: 's', label: 'S', items: [] }],
        // @ts-expect-error "board" is not a mode
        layouts: [{ layout: 'board' }],
        defaults: { mode: 'list', layouts: { list: {} } },
      }),
    ).toThrow()
  })

  test('rejects a function inside the schema at the type level', () => {
    const bad = defineViewSettings({
      version: 1,
      sections: [
        {
          id: 's',
          label: 'S',
          items: [
            {
              id: 'a',
              kind: 'toggle',
              // @ts-expect-error the schema is data: no functions
              label: () => 'A',
            },
          ],
        },
      ],
      defaults: { a: false },
    })
    expect(bad).toBeDefined()
  })
})

describe('defineViewSettings validation', () => {
  test('accepts a valid definition', () => {
    expect(() => defineUnchecked(minimal())).not.toThrow()
  })

  test('throws on a duplicate id between items', () => {
    const input = minimal({
      sections: [
        {
          id: 'main',
          label: 'Main',
          items: [
            { id: 'a', kind: 'toggle', label: 'A' },
            { id: 'a', kind: 'toggle', label: 'A again' },
          ],
        },
      ],
      fields: undefined,
      modes: undefined,
      defaults: { a: false },
    })
    expect(() => defineUnchecked(input)).toThrow(/duplicate id "a"/)
  })

  test('throws when an item shares its id with the fields group', () => {
    const input = minimal({
      fields: { id: 'a', label: 'Cols', fields: [{ id: 'f', label: 'F' }] },
    })
    expect(() => defineUnchecked(input)).toThrow(/duplicate id "a"/)
  })

  test('throws on an item with the reserved id "mode"', () => {
    const input = minimal({
      sections: [
        {
          id: 'main',
          label: 'Main',
          items: [{ id: 'mode', kind: 'toggle', label: 'Mode' }],
        },
      ],
      fields: undefined,
      modes: undefined,
      defaults: { mode: false },
    })
    expect(() => defineUnchecked(input)).toThrow(/"mode" is reserved/)
  })

  test('throws when a layout cites a mode that does not exist', () => {
    const input = minimal({ layouts: [{ layout: 'timeline' }] })
    expect(() => defineUnchecked(input)).toThrow(/not a mode/)
  })

  test('throws when a layout cites a section that does not exist', () => {
    const input = minimal({
      layouts: [{ layout: 'board', sections: ['nope'] }],
    })
    expect(() => defineUnchecked(input)).toThrow(/missing section "nope"/)
  })

  test('throws when a layout cites an item that does not exist', () => {
    const input = minimal({
      layouts: [{ layout: 'board', items: { nope: { hidden: true } } }],
    })
    expect(() => defineUnchecked(input)).toThrow(/missing item "nope"/)
  })

  test('throws when a layout cites an option that does not exist', () => {
    const input = minimal({
      layouts: [{ layout: 'board', items: { a: { options: ['x', 'z'] } } }],
    })
    expect(() => defineUnchecked(input)).toThrow(/missing option "z"/)
  })

  test('throws when a layout cites a field that does not exist', () => {
    const input = minimal({ layouts: [{ layout: 'board', fields: ['nope'] }] })
    expect(() => defineUnchecked(input)).toThrow(/missing field "nope"/)
  })

  test('throws when a layout default uses a key that is not an item', () => {
    const input = minimal({
      layouts: [{ layout: 'board', defaults: { nope: 'x' } }],
    })
    expect(() => defineUnchecked(input)).toThrow(/unknown key "nope"/)
  })

  test('throws when a layout default falls outside the layout options', () => {
    const input = minimal({
      layouts: [
        {
          layout: 'board',
          items: { a: { options: ['x'] } },
          defaults: { a: 'y' },
        },
      ],
    })
    expect(() => defineUnchecked(input)).toThrow(/invalid value for "a"/)
  })

  test('throws when a default is outside the options', () => {
    const input = minimal({
      defaults: {
        mode: 'list',
        layouts: {
          list: { a: 'z', cols: ['f'] },
          board: { a: 'x', cols: ['f'] },
        },
      },
    })
    expect(() => defineUnchecked(input)).toThrow(/invalid value for "a"/)
  })

  test('throws when a default field is not a known field', () => {
    const input = minimal({
      defaults: {
        mode: 'list',
        layouts: {
          list: { a: 'x', cols: ['ghost'] },
          board: { a: 'x', cols: ['f'] },
        },
      },
    })
    expect(() => defineUnchecked(input)).toThrow(/invalid value for "cols"/)
  })

  test('throws when a default is missing a key or has an extra one', () => {
    const missing = minimal({
      defaults: {
        mode: 'list',
        layouts: { list: { a: 'x' }, board: { a: 'x', cols: ['f'] } },
      },
    })
    expect(() => defineUnchecked(missing)).toThrow(/missing "cols"/)
    const extra = minimal({
      defaults: {
        mode: 'list',
        layouts: {
          list: { a: 'x', cols: ['f'], more: 1 },
          board: { a: 'x', cols: ['f'] },
        },
      },
    })
    expect(() => defineUnchecked(extra)).toThrow(/unknown key "more"/)
  })

  test('throws when the default mode is not a mode', () => {
    const input = minimal({
      defaults: {
        mode: 'timeline',
        layouts: {
          list: { a: 'x', cols: ['f'] },
          board: { a: 'x', cols: ['f'] },
        },
      },
    })
    expect(() => defineUnchecked(input)).toThrow(/defaults.mode/)
  })

  test('accepts null only for a single item with allLabel', () => {
    const base = minimal({
      modes: undefined,
      fields: undefined,
      layouts: undefined,
      sections: [
        {
          id: 'main',
          label: 'Main',
          items: [
            {
              id: 'a',
              kind: 'single',
              label: 'A',
              allLabel: 'All',
              options: [{ value: 'x', label: 'X' }],
            },
          ],
        },
      ],
      defaults: { a: null },
    })
    expect(() => defineUnchecked(base)).not.toThrow()
    const withoutAll = {
      ...base,
      sections: [
        {
          id: 'main',
          label: 'Main',
          items: [
            {
              id: 'a',
              kind: 'single',
              label: 'A',
              options: [{ value: 'x', label: 'X' }],
            },
          ],
        },
      ],
    }
    expect(() => defineUnchecked(withoutAll)).toThrow(/invalid value for "a"/)
  })
})

describe('resolveViewSettingsLayout', () => {
  test('returns the base schema without a mode', () => {
    const resolved = resolveViewSettingsLayout(schema)
    expect(resolved.sections).toEqual(schema.sections)
    expect(resolved.fields).toEqual(schema.fields)
    expect(resolved.defaults).toEqual(schema.defaults.layouts.list)
  })

  test('returns the base schema for a mode without an entry', () => {
    const resolved = resolveViewSettingsLayout(schema, 'list')
    expect(resolved.sections).toEqual(schema.sections)
    expect(resolved.fields).toEqual(schema.fields)
    expect(resolved.defaults).toEqual(schema.defaults.layouts.list)
  })

  test('applies sections subset and order', () => {
    const resolved = resolveViewSettingsLayout(schema, 'kanban')
    expect(resolved.sections.map((section) => section.id)).toEqual([
      'filter',
      'organize',
    ])
  })

  test('hides items and restricts options and label of an item', () => {
    const resolved = resolveViewSettingsLayout(schema, 'kanban')
    const ids = resolved.sections.flatMap((section) =>
      section.items.map((item) => item.id),
    )
    expect(ids).not.toContain('archived')
    const groupBy = resolved.sections
      .flatMap((section) => section.items)
      .find((item) => item.id === 'groupBy')
    expect(groupBy?.label).toBe('Columns')
    expect(
      groupBy?.kind === 'single'
        ? groupBy.options?.map((option) => option.value)
        : undefined,
    ).toEqual(['priority', 'status'])
  })

  test('does not touch the base schema when resolving', () => {
    const before = JSON.stringify(schema)
    resolveViewSettingsLayout(schema, 'kanban')
    expect(JSON.stringify(schema)).toBe(before)
  })

  test('restricts the fields offered by the layout', () => {
    const resolved = resolveViewSettingsLayout(schema, 'kanban')
    expect(resolved.fields?.fields.map((field) => field.id)).toEqual([
      'title',
      'status',
    ])
  })

  test('puts the layout defaults on top of the base defaults', () => {
    const resolved = resolveViewSettingsLayout(schema, 'kanban')
    expect(resolved.defaults.groupBy).toBe('status')
    expect(resolved.defaults.sort).toBe('due-asc')
  })
})

describe('defaults and reset', () => {
  test('defaultViewSettingsValue starts every layout at its own defaults', () => {
    expect(pristine.mode).toBe('list')
    expect(pristine.layouts.list.groupBy).toBe('none')
    expect(pristine.layouts.kanban.groupBy).toBe('status')
  })

  test('defaultViewSettingsValue with a mode starts in that mode', () => {
    expect(defaultViewSettingsValue(schema, 'kanban').mode).toBe('kanban')
  })

  test('resetViewSettings without a value equals the starting value', () => {
    expect(resetViewSettings(schema)).toEqual(pristine)
  })

  test('resetViewSettings brings back only the current layout and keeps the mode', () => {
    const edited = withMode(
      patch(patch(pristine, 'list', { sort: 'due-desc' }), 'kanban', {
        groupBy: 'priority',
        archived: true,
      }),
      'kanban',
    )
    const result = resetViewSettings(schema, edited)
    expect(result.mode).toBe('kanban')
    expect(result.layouts.kanban).toEqual(pristine.layouts.kanban)
    expect(result.layouts.list.sort).toBe('due-desc')
  })

  test('a flat schema resets to its defaults', () => {
    expect(resetViewSettings(flat)).toEqual(flat.defaults)
    expect(
      resetViewSettings(flat, { ...flat.defaults, order: 'desc' }),
    ).toEqual(flat.defaults)
  })
})

describe('countActiveFilters', () => {
  test('is zero for the defaults', () => {
    expect(countActiveFilters(schema, pristine)).toBe(0)
  })

  test('counts a single, a multi and a toggle that count as filters', () => {
    const value = patch(pristine, 'list', {
      status: 'open',
      tags: ['x'],
      archived: true,
    })
    expect(countActiveFilters(schema, value)).toBe(3)
  })

  test('ignores items that do not count as filters', () => {
    const value = patch(pristine, 'list', {
      groupBy: 'status',
      sort: 'due-desc',
      subtasks: true,
      columns: ['title'],
    })
    expect(countActiveFilters(schema, value)).toBe(0)
  })

  test('does not count a hidden item that keeps a changed value', () => {
    const value = withMode(
      patch(pristine, 'kanban', { archived: true }),
      'kanban',
    )
    expect(value.layouts.kanban.archived).toBe(true)
    expect(countActiveFilters(schema, value)).toBe(0)
  })

  test('counts that same value in the layout where the item is visible', () => {
    const value = patch(pristine, 'list', { archived: true })
    expect(countActiveFilters(schema, value)).toBe(1)
  })

  test('counts only the current layout', () => {
    const value = patch(pristine, 'kanban', { status: 'closed', tags: ['x'] })
    expect(countActiveFilters(schema, value)).toBe(0)
    expect(countActiveFilters(schema, withMode(value, 'kanban'))).toBe(2)
  })

  test('compares a multi against the layout default regardless of order', () => {
    const value = patch(pristine, 'list', { scope: ['b', 'a'] })
    expect(countActiveFilters(schema, value)).toBe(0)
    expect(
      countActiveFilters(schema, patch(pristine, 'list', { scope: ['a'] })),
    ).toBe(1)
  })

  test('compares against the layout default, not the base default', () => {
    const value = patch(pristine, 'kanban', { status: null })
    expect(countActiveFilters(schema, withMode(value, 'kanban'))).toBe(0)
  })

  test('works for a schema without modes', () => {
    expect(countActiveFilters(flat, flat.defaults)).toBe(0)
    expect(countActiveFilters(flat, { ...flat.defaults, closed: true })).toBe(1)
  })
})

describe('clearViewSettingsFilters', () => {
  test('returns only the filter items to their defaults', () => {
    const edited = patch(pristine, 'list', {
      status: 'closed',
      tags: ['x', 'y'],
      scope: ['c'],
      archived: true,
      groupBy: 'assignee',
      sort: 'due-desc',
      subtasks: true,
      columns: ['title'],
    })
    const cleared = clearViewSettingsFilters(schema, edited)
    expect(cleared.layouts.list).toEqual({
      ...pristine.layouts.list,
      groupBy: 'assignee',
      sort: 'due-desc',
      subtasks: true,
      columns: ['title'],
    })
    expect(cleared.mode).toBe('list')
    expect(countActiveFilters(schema, cleared)).toBe(0)
  })

  test('leaves the other layouts as they were', () => {
    const edited = patch(
      patch(pristine, 'list', { status: 'closed' }),
      'kanban',
      {
        status: 'open',
      },
    )
    const cleared = clearViewSettingsFilters(schema, edited)
    expect(cleared.layouts.kanban).toEqual(edited.layouts.kanban)
    expect(cleared.layouts.list.status).toBeNull()
  })

  test('leaves a hidden filter as it was', () => {
    const edited = withMode(
      patch(pristine, 'kanban', { archived: true, status: 'open' }),
      'kanban',
    )
    const cleared = clearViewSettingsFilters(schema, edited)
    expect(cleared.layouts.kanban.archived).toBe(true)
    expect(cleared.layouts.kanban.status).toBeNull()
  })

  test('does not mutate the value it receives', () => {
    const edited = patch(pristine, 'list', { status: 'closed' })
    const before = JSON.stringify(edited)
    clearViewSettingsFilters(schema, edited)
    expect(JSON.stringify(edited)).toBe(before)
  })

  test('works for a schema without modes', () => {
    const cleared = clearViewSettingsFilters(flat, {
      order: 'desc',
      closed: true,
      columns: ['title'],
    })
    expect(cleared).toEqual({
      order: 'desc',
      closed: false,
      columns: ['title'],
    })
  })
})

describe('isViewSettingsModified', () => {
  test('is false for the defaults', () => {
    expect(isViewSettingsModified(schema, pristine)).toBe(false)
    expect(isViewSettingsModified(flat, flat.defaults)).toBe(false)
  })

  test('is true when an item differs', () => {
    expect(
      isViewSettingsModified(
        schema,
        patch(pristine, 'list', { sort: 'due-desc' }),
      ),
    ).toBe(true)
    expect(
      isViewSettingsModified(
        schema,
        patch(pristine, 'list', { subtasks: true }),
      ),
    ).toBe(true)
  })

  test('is false when only the mode differs', () => {
    expect(isViewSettingsModified(schema, withMode(pristine, 'kanban'))).toBe(
      false,
    )
  })

  test('is true when the fields differ, false when only their order does', () => {
    expect(
      isViewSettingsModified(
        schema,
        patch(pristine, 'list', { columns: ['title', 'due'] }),
      ),
    ).toBe(true)
    expect(
      isViewSettingsModified(
        schema,
        patch(pristine, 'list', { columns: ['due', 'title', 'status'] }),
      ),
    ).toBe(false)
  })

  test('is false when a multi has the same elements in another order', () => {
    expect(
      isViewSettingsModified(
        schema,
        patch(pristine, 'list', { scope: ['b', 'a'] }),
      ),
    ).toBe(false)
  })

  test('judges the current layout, not the others', () => {
    const edited = patch(pristine, 'kanban', { sort: 'due-desc' })
    expect(isViewSettingsModified(schema, edited)).toBe(false)
    expect(isViewSettingsModified(schema, withMode(edited, 'kanban'))).toBe(
      true,
    )
  })

  test('compares with the layout defaults', () => {
    const inKanban = withMode(pristine, 'kanban')
    expect(inKanban.layouts.kanban.groupBy).toBe('status')
    const base = patch(inKanban, 'kanban', { groupBy: 'priority' })
    expect(isViewSettingsModified(schema, base)).toBe(true)
  })

  test('is false right after a reset', () => {
    const edited = patch(pristine, 'list', { sort: 'due-desc', archived: true })
    expect(isViewSettingsModified(schema, edited)).toBe(true)
    expect(
      isViewSettingsModified(schema, resetViewSettings(schema, edited)),
    ).toBe(false)
  })
})

describe('layout memory', () => {
  test('switching mode changes only the mode', () => {
    const edited = patch(
      patch(pristine, 'list', { groupBy: 'assignee' }),
      'kanban',
      {
        groupBy: 'priority',
      },
    )
    const toKanban = withMode(edited, 'kanban')
    const back = withMode(toKanban, 'list')
    expect(toKanban.layouts).toEqual(edited.layouts)
    expect(back.layouts.list.groupBy).toBe('assignee')
    expect(back.layouts.kanban.groupBy).toBe('priority')
  })

  test('a value hidden by the layout stays stored and visible again later', () => {
    const edited = patch(pristine, 'kanban', { groupBy: 'assignee' })
    const inKanban = withMode(edited, 'kanban')
    const resolved = resolveViewSettingsLayout(schema, 'kanban')
    const groupBy = resolved.sections
      .flatMap((section) => section.items)
      .find((item) => item.id === 'groupBy')
    expect(
      groupBy?.kind === 'single' &&
        groupBy.options?.some((option) => option.value === 'assignee'),
    ).toBe(false)
    expect(inKanban.layouts.kanban.groupBy).toBe('assignee')
  })

  test('the kanban layout offers priority and status and starts at status', () => {
    const resolved = resolveViewSettingsLayout(schema, 'kanban')
    const groupBy = resolved.sections
      .flatMap((section) => section.items)
      .find((item) => item.id === 'groupBy')
    expect(
      groupBy?.kind === 'single'
        ? groupBy.options?.map((option) => option.value)
        : undefined,
    ).toEqual(['priority', 'status'])
    expect(resolved.defaults.groupBy).toBe('status')
    const list = resolveViewSettingsLayout(schema, 'list')
    expect(list.defaults.groupBy).toBe('none')
  })
})

describe('snapshot and restore', () => {
  test('snapshot carries the schema version and the value', () => {
    const value = patch(pristine, 'list', { sort: 'due-desc' })
    expect(snapshotViewSettings(schema, value)).toEqual({ version: 2, value })
  })

  test('restores a snapshot written by the same schema unchanged', () => {
    const value = withMode(
      patch(
        patch(pristine, 'list', { status: 'closed', tags: ['t'] }),
        'kanban',
        {
          groupBy: 'priority',
        },
      ),
      'kanban',
    )
    const stored = JSON.parse(
      JSON.stringify(snapshotViewSettings(schema, value)),
    )
    expect(restoreViewSettings(schema, stored)).toEqual(value)
  })

  test('drops unknown keys', () => {
    const stored = {
      version: 2,
      value: {
        mode: 'list',
        stray: true,
        layouts: {
          list: { ...pristine.layouts.list, bogus: 1 },
          kanban: pristine.layouts.kanban,
          timeline: { a: 1 },
        },
      },
    }
    const restored = restoreViewSettings(schema, stored)
    expect(restored).toEqual(pristine)
    expect(Object.keys(restored)).toEqual(['mode', 'layouts'])
    expect(Object.keys(restored.layouts)).toEqual(['list', 'kanban'])
  })

  test('replaces values outside the options of their layout or of the wrong type with defaults', () => {
    const stored = {
      version: 2,
      value: {
        mode: 'list',
        layouts: {
          list: {
            ...pristine.layouts.list,
            groupBy: 'nope',
            sort: 3,
            status: 'archived',
            tags: [1],
            scope: ['a', 'z'],
            archived: 'yes',
            columns: ['title', 'ghost'],
            subtasks: true,
          },
          kanban: { ...pristine.layouts.kanban, groupBy: 'assignee' },
        },
      },
    }
    const restored = restoreViewSettings(schema, stored)
    expect(restored.layouts.list).toEqual({
      ...pristine.layouts.list,
      subtasks: true,
    })
    expect(restored.layouts.kanban.groupBy).toBe('status')
  })

  test('fills missing keys and layouts with defaults', () => {
    const stored = {
      version: 2,
      value: { mode: 'kanban', layouts: { list: { sort: 'due-desc' } } },
    }
    const restored = restoreViewSettings(schema, stored)
    expect(restored.mode).toBe('kanban')
    expect(restored.layouts.list).toEqual({
      ...pristine.layouts.list,
      sort: 'due-desc',
    })
    expect(restored.layouts.kanban).toEqual(pristine.layouts.kanban)
  })

  test('falls back to the default mode when the saved mode is unknown', () => {
    const stored = { version: 2, value: { mode: 'timeline', layouts: {} } }
    expect(restoreViewSettings(schema, stored).mode).toBe('list')
  })

  test('discards the whole value when the saved version is newer', () => {
    const stored = {
      version: 3,
      value: patch(pristine, 'list', { sort: 'due-desc' }),
    }
    expect(restoreViewSettings(schema, stored)).toEqual(pristine)
  })

  test('never throws on garbage input', () => {
    const garbage: unknown[] = [
      undefined,
      null,
      0,
      'text',
      [],
      {},
      { version: 'x', value: {} },
      { version: 2 },
      { version: 2, value: null },
      { version: 2, value: [] },
      { version: 2, value: { mode: 4, layouts: [] } },
      { version: 2, value: { mode: 'list', layouts: { list: 'x' } } },
      { version: Number.NaN, value: {} },
    ]
    for (const input of garbage) {
      expect(() => restoreViewSettings(schema, input)).not.toThrow()
      expect(
        isViewSettingsModified(schema, restoreViewSettings(schema, input)),
      ).toBe(false)
    }
  })

  test('applies migrations from the saved version up to the current one, in order', () => {
    const stored = {
      version: 1,
      value: { sort: 'newest', finished: true, columns: ['due'] },
    }
    const migrations: ViewSettingsMigrations = {
      1: (value) => ({
        ...value,
        order: value.sort === 'newest' ? 'desc' : 'asc',
      }),
      2: (value) => ({
        ...value,
        closed: value.finished === true && value.order === 'desc',
      }),
    }
    const restored = restoreViewSettings(flat, stored, migrations)
    expect(restored).toEqual({ order: 'desc', closed: true, columns: ['due'] })
  })

  test('without the migration, an old value loses what it cannot map', () => {
    const stored = {
      version: 1,
      value: { sort: 'newest', finished: true, columns: ['due'] },
    }
    expect(restoreViewSettings(flat, stored)).toEqual({
      order: 'asc',
      closed: false,
      columns: ['due'],
    })
  })

  test('does not apply migrations of versions the value already has', () => {
    const stored = {
      version: 3,
      value: { order: 'desc', closed: true, columns: [] },
    }
    const migrations = {
      1: () => ({ order: 'asc' }),
      2: () => ({ order: 'asc' }),
    }
    expect(restoreViewSettings(flat, stored, migrations)).toEqual({
      order: 'desc',
      closed: true,
      columns: [],
    })
  })

  test('a migration that throws or returns garbage yields a valid value', () => {
    const stored = { version: 1, value: { order: 'desc' } }
    expect(
      restoreViewSettings(flat, stored, {
        1: () => {
          throw new Error('boom')
        },
      }),
    ).toEqual(flat.defaults)
    expect(
      Reflect.apply(restoreViewSettings, undefined, [
        flat,
        stored,
        { 1: () => 'garbage' },
      ]),
    ).toEqual(flat.defaults)
  })

  test('migrates a snapshot of a schema with modes and layouts', () => {
    const stored = {
      version: 1,
      value: {
        mode: 'kanban',
        layouts: {
          list: { ...pristine.layouts.list, status: 'finished' },
          kanban: { ...pristine.layouts.kanban, status: 'finished' },
        },
      },
    }
    const migrations: ViewSettingsMigrations = {
      1: (value) => {
        if (!isObject(value.layouts)) return value
        const renamed = Object.fromEntries(
          Object.entries(value.layouts).map(([mode, layout]) => [
            mode,
            isObject(layout)
              ? {
                  ...layout,
                  status:
                    layout.status === 'finished' ? 'closed' : layout.status,
                }
              : layout,
          ]),
        )
        return { ...value, layouts: renamed }
      },
    }
    const restored = restoreViewSettings(schema, stored, migrations)
    expect(restored.mode).toBe('kanban')
    expect(restored.layouts.list.status).toBe('closed')
    expect(restored.layouts.kanban.status).toBe('closed')
    expect(restoreViewSettings(schema, stored).layouts.list.status).toBeNull()
  })
})
