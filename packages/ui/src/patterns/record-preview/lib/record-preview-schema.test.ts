import { describe, expect, test } from 'bun:test'
import { defineRecordGroup } from '../../record-group/lib/record-group-schema'
import {
  defineRecordPreview,
  type RecordPreviewGroupIdOf,
  type RecordPreviewSlotIdOf,
  type RecordPreviewTabIdOf,
  type RecordPreviewValue,
  recordPreviewSections,
} from './record-preview-schema'

const details = defineRecordGroup({
  display: 'fields',
  fields: [
    {
      id: 'status',
      kind: 'select',
      label: 'Status',
      options: [
        { label: 'Open', value: 'open' },
        { label: 'Closed', value: 'closed' },
      ],
    },
  ],
  title: 'Details',
})

const files = defineRecordGroup({ display: 'list', title: 'Files' })

const stacked = defineRecordPreview({
  display: 'groups',
  sections: [
    { group: details, id: 'details', kind: 'group' },
    { id: 'cover', kind: 'slot' },
    { group: files, id: 'files', kind: 'group' },
  ],
})

const tabbed = defineRecordPreview({
  display: 'tabs',
  tabs: [
    {
      id: 'summary',
      label: 'Summary',
      sections: [{ group: details, id: 'details', kind: 'group' }],
    },
    {
      id: 'files',
      label: 'Files',
      sections: [{ group: files, id: 'files', kind: 'group' }],
    },
  ],
})

describe('defineRecordPreview', () => {
  test('returns the schema it receives', () => {
    expect(stacked.sections).toHaveLength(3)
    expect(tabbed.tabs).toHaveLength(2)
  })

  test('keeps the schema plain data', () => {
    expect(JSON.parse(JSON.stringify(tabbed))).toEqual(tabbed)
  })

  test('throws on a repeated section id', () => {
    expect(() =>
      defineRecordPreview({
        display: 'groups',
        sections: [
          { group: details, id: 'details', kind: 'group' },
          { id: 'details', kind: 'slot' },
        ],
      }),
    ).toThrow('duplicate section "details"')
  })

  test('throws on a section id repeated across tabs', () => {
    expect(() =>
      defineRecordPreview({
        display: 'tabs',
        tabs: [
          {
            id: 'a',
            label: 'A',
            sections: [{ group: details, id: 'details', kind: 'group' }],
          },
          {
            id: 'b',
            label: 'B',
            sections: [{ group: details, id: 'details', kind: 'group' }],
          },
        ],
      }),
    ).toThrow('duplicate section "details"')
  })

  test('throws on an empty section id', () => {
    expect(() =>
      defineRecordPreview({
        display: 'groups',
        sections: [{ id: '', kind: 'slot' }],
      }),
    ).toThrow('a section has an empty id')
  })

  test('throws on a repeated tab id and on no tab', () => {
    expect(() =>
      defineRecordPreview({
        display: 'tabs',
        tabs: [
          { id: 'a', label: 'A', sections: [] },
          { id: 'a', label: 'B', sections: [] },
        ],
      }),
    ).toThrow('duplicate tab "a"')
    expect(() => defineRecordPreview({ display: 'tabs', tabs: [] })).toThrow(
      'a tabs preview has no tab',
    )
  })
})

describe('recordPreviewSections', () => {
  test('lists the sections of every tab in order', () => {
    expect(recordPreviewSections(tabbed).map((section) => section.id)).toEqual([
      'details',
      'files',
    ])
  })
})

describe('types', () => {
  test('derive ids and the value from the schema', () => {
    const group: RecordPreviewGroupIdOf<typeof stacked> = 'files'
    const slot: RecordPreviewSlotIdOf<typeof stacked> = 'cover'
    const tab: RecordPreviewTabIdOf<typeof tabbed> = 'summary'
    const value: RecordPreviewValue<typeof stacked> = {
      details: { status: 'open' },
      files: [{ id: 'f1', title: 'Contract.pdf' }],
    }
    // @ts-expect-error a slot is not a group
    const notGroup: RecordPreviewGroupIdOf<typeof stacked> = 'cover'
    const wrong: RecordPreviewValue<typeof stacked> = {
      // @ts-expect-error the option is not in the schema
      details: { status: 'x' },
    }

    expect([group, slot, tab, notGroup]).toEqual([
      'files',
      'cover',
      'summary',
      'cover',
    ])
    expect(value.details?.status).toBe('open')
    expect(wrong).toBeDefined()
  })
})
