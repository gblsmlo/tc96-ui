import { describe, expect, it } from 'bun:test'
import { documents1Definition } from './documents-1-definition'

describe('documents1Definition', () => {
  it('pins a settled record by its `pinned` field', () => {
    expect(documents1Definition.record.pin).toEqual({
      field: 'pinned',
      when: { settled: true },
    })
  })
})
