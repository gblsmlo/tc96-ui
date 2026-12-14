import { describe, expect, it } from 'bun:test'
import { readFileSync } from 'node:fs'
import { initialCollectionState } from '@tc96/patterns/collection/core'
import { propertyLabels } from '@tc96/primitives/lib/vocabulary'
import { documentsDefinition } from './documents-definition'
import { documentsRowOf } from './documents-options'
import type { DocumentsRecord, DocumentsUpload } from './types'

const base = {
  access: 'private',
  createdAt: '2026-11-24T14:20:00.000Z',
  createdById: null,
  id: 'r1',
  linkedTo: null,
  name: 'Registro',
  pinned: false,
} as const

const file = (
  contentType: string,
  upload?: DocumentsUpload | null,
): DocumentsRecord => ({
  ...base,
  contentType,
  kind: 'file',
  size: '1 MB',
  upload,
})

describe('documentsDefinition', () => {
  it('stays React-free across its module graph', () => {
    for (const name of [
      'documents-definition.ts',
      'documents-options.ts',
      'types.ts',
    ]) {
      const source = readFileSync(new URL(`./${name}`, import.meta.url), 'utf8')
      expect(source).not.toMatch(
        /from ['"](react|@phosphor-icons\/react|@tc96\/ui\/lib\/vocabulary)['"]/,
      )
    }
  })

  it('repeats the vocabulary type and creation date labels it cannot import', () => {
    const { columns, filters, groupings } = documentsDefinition.labels
    expect<string[]>([
      columns.type,
      filters.type,
      groupings.type,
      columns.createdAt,
    ]).toEqual([
      propertyLabels.type,
      propertyLabels.type,
      propertyLabels.type,
      propertyLabels.createdAt,
    ])
  })

  it('starts on the table, newest first, with every column', () => {
    const state = initialCollectionState(documentsDefinition)
    expect(state.layout).toBe('datatable')
    expect(state.sort).toEqual({ direction: 'desc', id: 'newest' })
    expect(state.visibleColumns).toEqual(
      documentsDefinition.columns.map((column) => column.id),
    )
  })

  it('keeps pinned records under the table header', () => {
    expect(documentsDefinition.record.stickyWhen).toEqual({ pinned: true })
  })

  it('runs every action from the selection bar, so the table has no row menu column', () => {
    for (const action of Object.values(documentsDefinition.actions))
      expect(action.on).toBe('selection')
  })
})

describe('documentsRowOf', () => {
  it('derives the type from the kind and the content type', () => {
    expect(documentsRowOf(file('image/png')).type).toBe('image')
    expect(documentsRowOf(file('application/pdf')).type).toBe('document')
    expect(documentsRowOf({ ...base, kind: 'note' }).type).toBe('note')
    expect(documentsRowOf({ ...base, kind: 'page' }).type).toBe('document')
    expect(
      documentsRowOf({ ...base, kind: 'link', url: 'https://tc96.dev' }).type,
    ).toBe('link')
  })

  it('marks only a file as a file', () => {
    expect(documentsRowOf(file('audio/mpeg')).file).toBe(true)
    expect(documentsRowOf({ ...base, kind: 'note' }).file).toBe(false)
  })

  it('settles a record only when no upload is in flight or failed', () => {
    const done = documentsRowOf(file('video/mp4', null))
    expect([done.settled, done.uploading]).toEqual([true, false])
    const sending = documentsRowOf(
      file('video/mp4', { progress: 40, status: 'uploading' }),
    )
    expect([sending.settled, sending.uploading]).toEqual([false, true])
    const failed = documentsRowOf(
      file('video/mp4', { error: 'Sem espaço', status: 'failed' }),
    )
    expect([failed.settled, failed.uploading]).toEqual([false, false])
  })
})
