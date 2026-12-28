import { describe, expect, expectTypeOf, test } from 'bun:test'
import {
  type ActivityDefinition,
  type ActivityEntry,
  type ActivityValue,
  activityFilterRecord,
  clearActivityFilters,
  countActiveActivityFilters,
  defaultActivityValue,
  defineActivity,
  groupActivitiesByDay,
  readActivityFilters,
  resolveActivityFilters,
  resolveConnectorState,
  setActivitySort,
} from './activity-schema'

const schema = defineActivity({
  version: 1,
  labels: {
    title: 'Atividade',
    filter: 'Filtrar e ordenar',
    filterSection: 'Filtrar',
    clearFilters: 'Limpar filtros',
    empty: 'Nenhuma atividade',
    kind: { action: 'Ações', comment: 'Comentários', connector: 'Conectores' },
  },
  connectors: [
    { id: 'gmail', label: 'Gmail', icon: 'email' },
    { id: 'google-calendar', label: 'Google Agenda', icon: 'calendar' },
  ],
  connectorStates: [
    { id: 'sent', label: 'Enviado', category: 'done' },
    { id: 'failed', category: 'failed' },
    { id: 'running', category: 'in-progress' },
  ],
  filters: [
    { id: 'kind', label: 'Tipo', allLabel: 'Todos' },
    { id: 'actor', label: 'Pessoa', allLabel: 'Todas' },
    { id: 'connector', label: 'Conector', allLabel: 'Todos' },
  ],
  sort: {
    label: 'Ordenar',
    options: [
      { value: 'newest', label: 'Mais recentes' },
      { value: 'oldest', label: 'Mais antigas' },
    ],
    default: 'newest',
  },
})

const bare = defineActivity({
  version: 1,
  labels: { title: 'Activity', filter: 'Filter', empty: 'Nothing yet' },
})

const loose: ActivityDefinition = schema

describe('defineActivity', () => {
  test('returns the schema it receives', () => {
    expect(schema.connectors[0]?.id).toBe('gmail')
    expect(bare.labels.title).toBe('Activity')
  })

  test('keeps the ids of connectors, states and sort options as literal types', () => {
    expectTypeOf<ActivityEntry<typeof schema>>().toExtend<ActivityEntry>()
    expectTypeOf<
      Extract<ActivityEntry<typeof schema>, { kind: 'connector' }>['connector']
    >().toEqualTypeOf<'gmail' | 'google-calendar'>()
    expectTypeOf<
      Extract<ActivityEntry<typeof schema>, { kind: 'connector' }>['state']
    >().toEqualTypeOf<'sent' | 'failed' | 'running'>()
    expectTypeOf<ActivityValue<typeof schema>['sort']>().toEqualTypeOf<
      'newest' | 'oldest' | undefined
    >()
    expectTypeOf<
      NonNullable<ActivityValue<typeof schema>['filters']['connector']>[number]
    >().toEqualTypeOf<'gmail' | 'google-calendar'>()
  })

  test('rejects a default sort that is not an option of the literal schema', () => {
    const invalid = {
      version: 1,
      labels: { title: 'T', filter: 'F', empty: 'E' },
      sort: {
        label: 'Sort',
        options: [{ value: 'newest', label: 'Newest' }],
        default: 'oldest',
      },
    } as const
    // @ts-expect-error 'oldest' is not an option
    expect(() => defineActivity(invalid)).toThrow(
      'sort.default "oldest" is not an option',
    )
  })

  test('is plain data', () => {
    expect(JSON.parse(JSON.stringify(schema))).toEqual(schema)
  })

  test('throws on a duplicate connector', () => {
    expect(() =>
      defineActivity({
        ...loose,
        connectors: [
          { id: 'gmail', label: 'Gmail' },
          { id: 'gmail', label: 'Again' },
        ],
      }),
    ).toThrow('duplicate connector "gmail"')
  })

  test('throws on a duplicate connector state', () => {
    expect(() =>
      defineActivity({
        ...loose,
        connectorStates: [
          { id: 'sent', category: 'done' },
          { id: 'sent', category: 'todo' },
        ],
      }),
    ).toThrow('duplicate connector state "sent"')
  })

  test('throws on a state whose category is not in the vocabulary', () => {
    expect(() =>
      defineActivity({
        ...loose,
        connectorStates: [{ id: 'sent', category: 'unknown' as 'done' }],
      }),
    ).toThrow('unknown category "unknown"')
  })

  test('throws on a grouping it cannot draw', () => {
    const grouped = (
      value: 'actor' | 'day' | 'kind' | 'none',
      byDefault = value,
    ): ActivityDefinition => ({
      ...bare,
      groupBy: {
        default: byDefault,
        label: 'Group by',
        options: [{ label: 'Option', value }],
      },
    })
    expect(() => defineActivity(grouped('week' as 'day'))).toThrow(
      'unknown grouping "week"',
    )
    expect(() => defineActivity(grouped('day', 'actor'))).toThrow(
      'groupBy.default "actor" is not an option',
    )
    expect(() => defineActivity(grouped('kind'))).toThrow(
      'the "kind" grouping needs labels.kind',
    )
    expect(defaultActivityValue(defineActivity(grouped('actor')))).toEqual({
      filters: {},
      groupBy: 'actor',
    })
  })

  test('throws when the default sort is not an option', () => {
    expect(() =>
      defineActivity<ActivityDefinition>({
        ...loose,
        sort: {
          label: 'Sort',
          options: [{ value: 'newest', label: 'Newest' }],
          default: 'oldest',
        },
      }),
    ).toThrow('sort.default "oldest" is not an option')
  })

  test('throws on a sort without options', () => {
    expect(() =>
      defineActivity<ActivityDefinition>({
        ...loose,
        sort: { label: 'Sort', options: [], default: 'newest' },
      }),
    ).toThrow('sort needs at least one option')
  })

  test('throws on a filter outside the closed list and on a repeated one', () => {
    expect(() =>
      defineActivity({
        ...loose,
        filters: [{ id: 'status' as 'kind', label: 'Status', allLabel: 'All' }],
      }),
    ).toThrow('unknown filter "status"')
    expect(() =>
      defineActivity({
        ...loose,
        filters: [
          { id: 'actor', label: 'A', allLabel: 'All' },
          { id: 'actor', label: 'B', allLabel: 'All' },
        ],
      }),
    ).toThrow('duplicate filter "actor"')
  })

  test('throws when a filter needs what the schema does not declare', () => {
    expect(() =>
      defineActivity({
        version: 1,
        labels: { title: 'T', filter: 'F', empty: 'E' },
        filters: [{ id: 'kind', label: 'Kind', allLabel: 'All' }],
      }),
    ).toThrow('the "kind" filter needs labels.kind')
    expect(() =>
      defineActivity({
        version: 1,
        labels: { title: 'T', filter: 'F', empty: 'E' },
        filters: [{ id: 'connector', label: 'Connector', allLabel: 'All' }],
      }),
    ).toThrow('the "connector" filter needs connectors')
  })

  test('throws on a version that is not a positive integer', () => {
    expect(() => defineActivity({ ...loose, version: 0 })).toThrow(
      'version must be a positive integer',
    )
  })
})

describe('defaultActivityValue', () => {
  test('starts with no filter and the default sort', () => {
    expect(defaultActivityValue(schema)).toEqual({
      filters: {},
      sort: 'newest',
    })
  })

  test('has no sort key when the schema has no sort', () => {
    expect(defaultActivityValue(bare)).toEqual({ filters: {} })
    expect('sort' in defaultActivityValue(bare)).toBe(false)
  })
})

describe('countActiveActivityFilters', () => {
  test('sums the selected values of every filter', () => {
    expect(countActiveActivityFilters(defaultActivityValue(schema))).toBe(0)
    expect(
      countActiveActivityFilters<typeof schema>({
        filters: {
          actor: ['ana'],
          connector: ['gmail', 'google-calendar'],
          kind: ['comment'],
        },
        sort: 'newest',
      }),
    ).toBe(4)
  })

  test('counts an empty list as no filter', () => {
    expect(
      countActiveActivityFilters<typeof schema>({
        filters: { kind: [], actor: [] },
      }),
    ).toBe(0)
  })
})

describe('clearActivityFilters', () => {
  test('empties the filters and keeps the sort', () => {
    expect(
      clearActivityFilters<typeof schema>({
        filters: { kind: ['comment'], connector: ['gmail'] },
        sort: 'oldest',
      }),
    ).toEqual({ filters: {}, sort: 'oldest' })
  })

  test('does not mutate the value it receives', () => {
    const value: ActivityValue<typeof schema> = {
      filters: { kind: ['action'] },
      sort: 'newest',
    }
    clearActivityFilters(value)
    expect(value.filters.kind).toEqual(['action'])
  })

  test('leaves no sort key when the value has none', () => {
    expect('sort' in clearActivityFilters<typeof bare>({ filters: {} })).toBe(
      false,
    )
  })
})

describe('resolveConnectorState', () => {
  test('uses the label of the schema', () => {
    expect(resolveConnectorState(schema, 'sent')).toEqual({
      category: 'done',
      label: 'Enviado',
    })
  })

  test('falls back to the vocabulary label of the category in pt-BR', () => {
    expect(resolveConnectorState(schema, 'running', 'pt-BR')).toEqual({
      category: 'in-progress',
      label: 'Em andamento',
    })
  })

  test('falls back to the vocabulary label of the category in English', () => {
    expect(resolveConnectorState(schema, 'running').label).toBe('In progress')
    expect(resolveConnectorState(schema, 'running', 'en')).toEqual({
      category: 'in-progress',
      label: 'In progress',
    })
    expect(resolveConnectorState(schema, 'running', 'en-GB').label).toBe(
      'In progress',
    )
  })

  test('maps a domain state to its category and keeps its own label', () => {
    expect(resolveConnectorState(schema, 'failed', 'pt-BR')).toEqual({
      category: 'blocked',
      label: 'Falhou',
    })
    expect(resolveConnectorState(schema, 'failed', 'en')).toEqual({
      category: 'blocked',
      label: 'Failed',
    })
  })

  test('gives the neutral todo category and the id to a state the schema lacks', () => {
    expect(resolveConnectorState(loose, 'missing')).toEqual({
      category: 'todo',
      label: 'missing',
    })
  })
})

describe('resolveActivityFilters', () => {
  const people = [
    { id: 'ana', label: 'Ana Lima' },
    { id: 'rafael', label: 'Rafael Souza' },
  ]

  test('builds the options of each filter in the schema order', () => {
    const filters = resolveActivityFilters(schema, { people })
    expect(filters.map(({ id }) => id)).toEqual(['kind', 'actor', 'connector'])
    expect(filters[0]?.options).toEqual([
      { label: 'Ações', value: 'action' },
      { label: 'Comentários', value: 'comment' },
      { label: 'Conectores', value: 'connector' },
    ])
    expect(filters[1]?.options).toEqual([
      { label: 'Ana Lima', value: 'ana' },
      { label: 'Rafael Souza', value: 'rafael' },
    ])
    expect(filters[2]?.options).toEqual([
      { icon: 'email', label: 'Gmail', value: 'gmail' },
      { icon: 'calendar', label: 'Google Agenda', value: 'google-calendar' },
    ])
  })

  test('carries the label and the all label of the schema', () => {
    const [kind] = resolveActivityFilters(schema, { people })
    expect(kind?.label).toBe('Tipo')
    expect(kind?.allLabel).toBe('Todos')
  })

  test('leaves out the actor filter without people', () => {
    expect(resolveActivityFilters(schema).map(({ id }) => id)).toEqual([
      'kind',
      'connector',
    ])
  })

  test('returns nothing for a schema without filters', () => {
    expect(resolveActivityFilters(bare, { people })).toEqual([])
  })
})

describe('groupActivitiesByDay', () => {
  const now = new Date('2026-12-06T15:00:00.000Z')
  const entries = [
    { at: '2026-12-06T14:30:00.000Z', id: 'a' },
    { at: '2026-12-06T02:30:00.000Z', id: 'b' },
    { at: '2026-12-05T20:00:00.000Z', id: 'c' },
    { at: '2026-12-02T12:00:00.000Z', id: 'd' },
  ]
  const ids = (
    days: ReturnType<typeof groupActivitiesByDay<(typeof entries)[number]>>,
  ) => days.map((day) => day.entries.map((entry) => entry.id))

  test('opens a day for each change of calendar day and keeps the order', () => {
    const days = groupActivitiesByDay(entries, {
      locale: 'pt-BR',
      now,
      timeZone: 'America/Sao_Paulo',
    })
    expect(ids(days)).toEqual([['a'], ['b', 'c'], ['d']])
    expect(days.map((day) => day.key)).toEqual([
      '2026-12-06',
      '2026-12-05',
      '2026-12-02',
    ])
    expect(days.map((day) => day.dayOffset)).toEqual([0, -1, -4])
  })

  test('moves the day boundary with the time zone', () => {
    const utc = groupActivitiesByDay(entries, {
      locale: 'pt-BR',
      now,
      timeZone: 'UTC',
    })
    expect(ids(utc)).toEqual([['a', 'b'], ['c'], ['d']])
    const tokyo = groupActivitiesByDay(entries, {
      locale: 'pt-BR',
      now,
      timeZone: 'Asia/Tokyo',
    })
    expect(ids(tokyo)).toEqual([['a', 'b', 'c'], ['d']])
  })

  test('does not sort: a later day received after an earlier one opens a new group', () => {
    const days = groupActivitiesByDay(
      [
        { at: '2026-12-05T20:00:00.000Z', id: 'old' },
        { at: '2026-12-06T14:30:00.000Z', id: 'new' },
        { at: '2026-12-05T10:00:00.000Z', id: 'old-again' },
      ],
      { now, timeZone: 'America/Sao_Paulo' },
    )
    expect(ids(days)).toEqual([['old'], ['new'], ['old-again']])
  })

  test('names yesterday, today and tomorrow in pt-BR', () => {
    const days = groupActivitiesByDay(
      [{ at: '2026-12-07T14:00:00.000Z', id: 'next' }, ...entries.slice(0, 3)],
      { locale: 'pt-BR', now, timeZone: 'America/Sao_Paulo' },
    )
    expect(days.map((day) => day.label)).toEqual(['Amanhã', 'Hoje', 'Ontem'])
  })

  test('names yesterday and today in en and spells any other day', () => {
    const days = groupActivitiesByDay(entries, {
      locale: 'en',
      now,
      timeZone: 'America/Sao_Paulo',
    })
    expect(days.map((day) => day.label.slice(0, 5))).toEqual([
      'Today',
      'Yeste',
      'Wedne',
    ])
    expect(days[2]?.label).toContain('December')
  })

  test('spells the weekday, the day and the month of an older day in pt-BR', () => {
    const [day] = groupActivitiesByDay(
      [entries[3] as (typeof entries)[number]],
      {
        locale: 'pt-BR',
        now,
        timeZone: 'America/Sao_Paulo',
      },
    )
    expect(day?.label).toContain('quarta-feira')
    expect(day?.label).toContain('2 de dezembro')
  })

  test('returns no day for no entry', () => {
    expect(groupActivitiesByDay([], { now })).toEqual([])
  })

  test('throws on an entry whose instant is invalid', () => {
    expect(() =>
      groupActivitiesByDay([{ at: 'yesterday', id: 'x' }], { now }),
    ).toThrow('"yesterday" is not a valid ISO 8601 instant')
  })
})

describe('readActivityFilters and activityFilterRecord', () => {
  test('reads what a filter menu reports and drops empty lists and unknown kinds', () => {
    expect(
      readActivityFilters<typeof schema>({
        actor: [],
        connector: ['gmail'],
        kind: ['comment', 'weird'],
      }),
    ).toEqual({ connector: ['gmail'], kind: ['comment'] })
  })

  test('round-trips the selected values', () => {
    const filters = { actor: ['ana'], kind: ['action' as const] }
    expect(
      readActivityFilters<typeof schema>(
        activityFilterRecord<typeof schema>({ filters }),
      ),
    ).toEqual(filters)
  })
})

describe('setActivitySort', () => {
  test('changes the sort to an option of the schema', () => {
    expect(
      setActivitySort(schema, defaultActivityValue(schema), 'oldest'),
    ).toEqual({ filters: {}, sort: 'oldest' })
  })

  test('ignores a sort the schema does not list', () => {
    const value = defaultActivityValue(schema)
    expect(setActivitySort(schema, value, 'random')).toBe(value)
  })
})
