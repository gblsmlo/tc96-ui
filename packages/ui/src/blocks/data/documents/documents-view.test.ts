import { describe, expect, it } from 'bun:test'
import { readFileSync } from 'node:fs'
import { initialCollectionViewState } from '@tc96/ui/patterns/collection-view/core'
import { documentsRowOf } from './documents-options'
import { documentsView } from './documents-view'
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

describe('documentsView', () => {
  it('stays React-free across its module graph', () => {
    for (const name of [
      'documents-view.ts',
      'documents-options.ts',
      'types.ts',
    ]) {
      const source = readFileSync(new URL(`./${name}`, import.meta.url), 'utf8')
      expect(source).not.toMatch(/from ['"](react|@phosphor-icons\/react)['"]/)
    }
  })

  it('starts on the table, newest first, with every column', () => {
    const state = initialCollectionViewState(documentsView)
    expect(state.layout).toBe('datatable')
    expect(state.sort).toEqual({ direction: 'desc', id: 'newest' })
    expect(state.visibleColumns).toEqual(
      documentsView.columns.map((column) => column.id),
    )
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
