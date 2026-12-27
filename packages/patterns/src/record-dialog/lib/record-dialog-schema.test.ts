import { describe, expect, expectTypeOf, test } from 'bun:test'
import { statusLabels } from '@tc96/core/vocabulary'
import {
  defaultRecordDialogValue,
  defineRecordDialog,
  type RecordDialogValue,
  recordDialogMenuProperties,
  recordDialogTitleProperty,
  toggleRecordDialogProperty,
  visibleRecordDialogProperties,
} from './record-dialog-schema'

const schema = defineRecordDialog({
  key: 'tasks',
  headline: {
    title: { label: 'Task title', placeholder: 'Task title', required: true },
    description: { label: 'Task description', placeholder: 'Add a note…' },
  },
  properties: [
    {
      icon: 'status',
      id: 'status',
      kind: 'select',
      label: 'Status',
      options: [
        {
          appearance: { kind: 'status', value: 'todo' },
          label: statusLabels.todo,
          value: 'todo',
        },
        {
          appearance: { kind: 'status', value: 'done' },
          label: statusLabels.done,
          value: 'done',
        },
      ],
    },
    { icon: 'person', id: 'assigneeIds', kind: 'people', label: 'Assignees' },
    { icon: 'priority', id: 'priority', kind: 'select', label: 'Priority' },
    { icon: 'due', id: 'dueAt', kind: 'date', label: 'Due date' },
    { icon: 'tags', id: 'tagIds', kind: 'tags', label: 'Tags' },
  ],
  defaults: ['status', 'assigneeIds', 'priority'],
  texts: {
    moreProperties: 'More properties',
    submit: 'Create task',
    title: 'New task',
    titleRequired: 'Give the task a title.',
  },
})

describe('defineRecordDialog', () => {
  test('returns the schema unchanged and survives a JSON round trip', () => {
    expect(JSON.parse(JSON.stringify(schema))).toEqual(schema)
  })

  test('throws on an empty key', () => {
    expect(() => defineRecordDialog({ ...schema, key: '' })).toThrow(
      'empty key',
    )
  })

  test('throws on create-more without its label', () => {
    expect(() => defineRecordDialog({ ...schema, createMore: true })).toThrow(
      'createMore needs texts.createMore',
    )
  })

  test('throws on properties outside defaults without the menu label', () => {
    expect(() =>
      defineRecordDialog({
        ...schema,
        texts: { submit: 'Create task', title: 'New task' },
      }),
    ).toThrow('properties outside defaults need texts.moreProperties')
  })

  test('needs no menu label when every property is a default', () => {
    expect(() =>
      defineRecordDialog({
        ...schema,
        defaults: schema.properties.map((property) => property.id),
        texts: { submit: 'Create task', title: 'New task' },
      }),
    ).not.toThrow()
  })

  test('places every property in exactly one group', () => {
    const steps = {
      ...schema,
      texts: { ...schema.texts, next: 'Next', previous: 'Back' },
    }
    expect(() =>
      defineRecordDialog({
        ...steps,
        groups: [
          { id: 'main', label: 'Main', properties: ['status', 'assigneeIds'] },
          {
            id: 'more',
            label: 'More',
            properties: ['priority', 'dueAt', 'tagIds'],
          },
        ],
      }),
    ).not.toThrow()
    expect(() =>
      defineRecordDialog({
        ...steps,
        groups: [{ id: 'main', label: 'Main', properties: ['status'] }],
      }),
    ).toThrow('"assigneeIds" is in no group')
    expect(() =>
      defineRecordDialog({
        ...steps,
        groups: [
          {
            id: 'main',
            label: 'Main',
            properties: ['status', 'assigneeIds', 'priority', 'dueAt'],
          },
          { id: 'more', label: 'More', properties: ['tagIds', 'status'] },
        ],
      }),
    ).toThrow('"status" is in more than one group')
  })

  test('accepts an empty group only as the last step', () => {
    const steps = {
      ...schema,
      texts: { ...schema.texts, next: 'Next', previous: 'Back' },
    }
    const all = {
      id: 'main',
      label: 'Main',
      properties: ['status', 'assigneeIds', 'priority', 'dueAt', 'tagIds'],
    }
    const review = { id: 'review', label: 'Review', properties: [] }
    expect(() =>
      defineRecordDialog({ ...steps, groups: [all, review] }),
    ).not.toThrow()
    expect(() =>
      defineRecordDialog({ ...steps, groups: [review, all] }),
    ).toThrow('group "review" is empty and not the last')
  })

  test('places slots in sections, never beside steps', () => {
    const properties = [{ id: 'day', kind: 'date', label: 'Day' }] as const
    const base = {
      defaults: ['day'],
      key: 'slots',
      properties,
      slots: [{ id: 'number' }],
      texts: { submit: 'Save', title: 'New' },
    }
    const section = { id: 'main', label: 'Main', properties: ['day', 'number'] }
    expect(() =>
      defineRecordDialog({ ...base, sections: [section] }),
    ).not.toThrow()
    expect(() => defineRecordDialog(base)).toThrow(
      'slots need groups or sections',
    )
    expect(() =>
      defineRecordDialog({
        ...base,
        sections: [{ ...section, properties: ['day'] }],
      }),
    ).toThrow('"number" is in no group')
    expect(() =>
      defineRecordDialog({ ...base, groups: [section], sections: [section] }),
    ).toThrow('groups and sections together')
  })

  test('throws on steps without the next and previous labels', () => {
    expect(() =>
      defineRecordDialog({
        ...schema,
        groups: [
          { id: 'main', label: 'Main', properties: ['status', 'assigneeIds'] },
          {
            id: 'more',
            label: 'More',
            properties: ['priority', 'dueAt', 'tagIds'],
          },
        ],
      }),
    ).toThrow('groups need texts.next and texts.previous')
  })

  test('accepts a body-only dialog with no headline and no properties', () => {
    const rename = defineRecordDialog({
      key: 'rename-document',
      properties: [],
      defaults: [],
      texts: {
        description: 'Choose the new name.',
        submit: 'Rename',
        title: 'Rename document',
      },
    })
    expect('headline' in rename).toBe(false)
  })

  test('throws on a repeated property id', () => {
    expect(() =>
      defineRecordDialog({
        ...schema,
        properties: [
          { id: 'a', kind: 'text', label: 'A' },
          { id: 'a', kind: 'date', label: 'A' },
        ],
        defaults: [],
      }),
    ).toThrow('duplicate id "a"')
  })

  test('throws on a repeated option value', () => {
    expect(() =>
      defineRecordDialog({
        ...schema,
        properties: [
          {
            id: 'kind',
            kind: 'select',
            label: 'Kind',
            options: [
              { label: 'A', value: 'a' },
              { label: 'B', value: 'a' },
            ],
          },
        ],
        defaults: [],
      }),
    ).toThrow('duplicate option "a" in "kind"')
  })

  test('throws on a property named like a headline field', () => {
    for (const id of ['title', 'description']) {
      expect(() =>
        defineRecordDialog({
          ...schema,
          properties: [{ id, kind: 'text', label: 'X' }],
          defaults: [],
        }),
      ).toThrow(`"${id}" is a headline field`)
    }
  })

  test('throws on a default that is not a property', () => {
    expect(() =>
      defineRecordDialog({ ...schema, defaults: ['status', 'missing'] }),
    ).toThrow('default "missing" is not a property')
  })

  test('throws on a repeated default', () => {
    expect(() =>
      defineRecordDialog({ ...schema, defaults: ['status', 'status'] }),
    ).toThrow('duplicate default "status"')
  })

  test('accepts only vocabulary icon names on a property', () => {
    defineRecordDialog({
      ...schema,
      properties: [
        // @ts-expect-error an icon outside propertyIcons is a type error
        { icon: 'calendar', id: 'dueAt', kind: 'date', label: 'Due' },
      ],
      defaults: [],
    })
  })
})

describe('defaultRecordDialogValue', () => {
  test('starts with an empty headline, lists for tags and people, null for the rest', () => {
    expect(defaultRecordDialogValue(schema)).toEqual({
      assigneeIds: [],
      description: '',
      dueAt: null,
      priority: null,
      status: null,
      tagIds: [],
      title: '',
    })
  })

  test('leaves the headline out when the schema has none', () => {
    const rename = defineRecordDialog({
      key: 'rename-document',
      properties: [],
      defaults: [],
      texts: { submit: 'Rename', title: 'Rename document' },
    })
    const value: RecordDialogValue<typeof rename> = {}
    expect(defaultRecordDialogValue(rename)).toEqual(value)
  })

  test('types the value from the schema', () => {
    const value: RecordDialogValue<typeof schema> = {
      assigneeIds: ['ana'],
      description: '',
      dueAt: null,
      priority: 'high',
      status: 'done',
      tagIds: [],
      title: 'Ship it',
    }
    const invalid: RecordDialogValue<typeof schema> = {
      ...value,
      // @ts-expect-error an option outside the schema is a type error
      status: 'other',
    }
    expect(String(invalid.status)).toBe('other')
  })
})

describe('visibleRecordDialogProperties', () => {
  test('shows the defaults, in their order, without a stored choice', () => {
    expect(visibleRecordDialogProperties(schema).map((p) => p.id)).toEqual([
      'status',
      'assigneeIds',
      'priority',
    ])
  })

  test('follows a stored choice and skips ids the schema no longer has', () => {
    expect(
      visibleRecordDialogProperties(schema, [
        'dueAt',
        'assignee',
        'status',
      ]).map((p) => p.id),
    ).toEqual(['dueAt', 'status'])
  })
})

describe('toggleRecordDialogProperty', () => {
  test('adds a property at the end', () => {
    expect(
      toggleRecordDialogProperty(['status', 'priority'], 'tagIds', true),
    ).toEqual(['status', 'priority', 'tagIds'])
  })

  test('removes a property and keeps the rest in order', () => {
    expect(
      toggleRecordDialogProperty(
        ['status', 'priority', 'dueAt'],
        'priority',
        false,
      ),
    ).toEqual(['status', 'dueAt'])
  })

  test('never repeats a property already shown', () => {
    expect(toggleRecordDialogProperty(['status'], 'status', true)).toEqual([
      'status',
    ])
  })
})

describe('recordDialogMenuProperties', () => {
  test('lists the shown properties first, then the others in schema order', () => {
    expect(
      recordDialogMenuProperties(schema, ['priority', 'status']).map(
        (p) => p.id,
      ),
    ).toEqual(['priority', 'status', 'assigneeIds', 'dueAt', 'tagIds'])
  })
})

describe('defineRecordDialog discard texts', () => {
  const base = {
    key: 'notes',
    properties: [],
    defaults: [],
    texts: { submit: 'Save', title: 'New note' },
  } as const

  test('accepts the title, the confirm and the cancel together', () => {
    expect(() =>
      defineRecordDialog({
        ...base,
        texts: {
          ...base.texts,
          discardCancel: 'Keep editing',
          discardConfirm: 'Discard',
          discardTitle: 'Discard the note?',
        },
      }),
    ).not.toThrow()
  })

  test('refuses a discard confirmation with a text missing', () => {
    expect(() =>
      defineRecordDialog({
        ...base,
        texts: { ...base.texts, discardTitle: 'Discard the note?' },
      }),
    ).toThrow(
      'defineRecordDialog: a discard confirmation needs discardTitle, discardConfirm and discardCancel',
    )
  })
})

describe('money title', () => {
  const transfer = defineRecordDialog({
    key: 'transfer',
    headline: {
      title: {
        currency: 'BRL',
        id: 'amountCents',
        kind: 'money',
        label: 'Amount',
        min: 1,
        required: true,
      },
    },
    properties: [{ id: 'day', kind: 'date', label: 'Day' }],
    defaults: ['day'],
    texts: { submit: 'Save', title: 'New' },
  })

  test('starts with no amount under its id and no title or description', () => {
    expect(defaultRecordDialogValue(transfer)).toEqual({
      amountCents: null,
      day: null,
    })
    expectTypeOf<
      RecordDialogValue<typeof transfer>['amountCents']
    >().toEqualTypeOf<number | null>()
    expectTypeOf<RecordDialogValue<typeof transfer>>().not.toHaveProperty(
      'title',
    )
  })

  test('describes the title as a money property under its id', () => {
    expect(recordDialogTitleProperty(transfer.headline)).toEqual({
      currency: 'BRL',
      id: 'amountCents',
      kind: 'money',
      label: 'Amount',
      max: undefined,
      min: 1,
      placeholder: undefined,
      required: true,
    })
    expect(recordDialogTitleProperty({ title: { label: 'Title' } })).toBeNull()
  })

  test('throws when the amount id is a property or a headline field', () => {
    const base = {
      key: 'transfer',
      properties: [{ id: 'day', kind: 'date', label: 'Day' }],
      defaults: ['day'],
      texts: { submit: 'Save', title: 'New' },
    } as const
    expect(() =>
      defineRecordDialog({
        ...base,
        headline: { title: { id: 'day', kind: 'money', label: 'Amount' } },
      }),
    ).toThrow('"day" is the money title')
    expect(() =>
      defineRecordDialog({
        ...base,
        headline: { title: { id: 'title', kind: 'money', label: 'Amount' } },
      }),
    ).toThrow('the money title "title" is a headline field')
  })
})
