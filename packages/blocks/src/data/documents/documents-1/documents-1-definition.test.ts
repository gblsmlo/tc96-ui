import { describe, expect, it } from 'bun:test'
import { readFileSync } from 'node:fs'
import { initialCollectionState } from '@tc96/patterns/collection/core'
import { propertyLabels } from '@tc96/primitives/lib/vocabulary'
import { documents1Definition } from './documents-1-definition'

describe('documents1Definition', () => {
  it('stays React-free across its module graph', () => {
    for (const name of [
      'documents-1-definition.ts',
      '../shared/documents-definition.ts',
      '../shared/documents-options.ts',
      '../shared/types.ts',
    ]) {
      const source = readFileSync(new URL(`./${name}`, import.meta.url), 'utf8')
      expect(source).not.toMatch(
        /from ['"](react|@phosphor-icons\/react|@tc96\/ui\/lib\/vocabulary)['"]/,
      )
    }
  })

  it('repeats the vocabulary type and creation date labels it cannot import', () => {
    const { columns, filters, groupings } = documents1Definition.labels
    expect<string[]>([filters.type, groupings.type, columns.createdAt]).toEqual(
      [propertyLabels.type, propertyLabels.type, propertyLabels.createdAt],
    )
  })

  it('starts on the table, newest first, with every column', () => {
    const state = initialCollectionState(documents1Definition)
    expect(state.layout).toBe('datatable')
    expect(state.sort).toEqual({ direction: 'desc', id: 'newest' })
    expect(state.visibleColumns).toEqual(
      documents1Definition.columns.map((column) => column.id),
    )
  })

  it('keeps pinned records under the table header', () => {
    expect(documents1Definition.record.stickyWhen).toEqual({ pinned: true })
  })

  it('runs every action from the selection bar, so the table has no row menu column', () => {
    for (const action of Object.values(documents1Definition.actions))
      expect<string | readonly string[]>(action.on).toBe('selection')
  })

  it('keeps Download and Visibility under More actions and draws Pin and Unpin as one', () => {
    const { actions } = documents1Definition
    const grouped = Object.entries(actions).flatMap(([id, action]) =>
      'menu' in action && action.menu === 'more' ? [id] : [],
    )
    expect(grouped).toEqual(['download', 'share'])
    expect(actions.unpin).toMatchObject({ toggleOf: 'pin' })
  })
})
