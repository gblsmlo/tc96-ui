import { describe, expect, test } from 'bun:test'

import { isAllowedBy } from './is-allowed-by'

describe('isAllowedBy', () => {
  test('allows every record when there is no condition', () => {
    expect(isAllowedBy(undefined, { read: true })).toBe(true)
  })

  test('allows every record when the condition is empty', () => {
    expect(isAllowedBy({}, { read: true })).toBe(true)
  })

  test('allows a record whose field equals the wanted value', () => {
    expect(isAllowedBy({ read: false }, { read: false })).toBe(true)
    expect(isAllowedBy({ openable: true }, { openable: true })).toBe(true)
  })

  test('refuses a record whose boolean field is the opposite of the wanted value', () => {
    expect(isAllowedBy({ read: false }, { read: true })).toBe(false)
    expect(isAllowedBy({ openable: true }, { openable: false })).toBe(false)
  })

  test('allows a record that does not have the field', () => {
    expect(isAllowedBy({ read: false }, { title: 'x' })).toBe(true)
    expect(isAllowedBy({ openable: true }, { openable: undefined })).toBe(true)
  })

  test('allows a record whose field is not a boolean', () => {
    expect(isAllowedBy({ owner: true }, { owner: 'ana' })).toBe(true)
    expect(isAllowedBy({ owner: false }, { owner: 'ana' })).toBe(true)
  })

  test('needs every field of the condition to hold', () => {
    const when = { read: false, openable: true }
    expect(isAllowedBy(when, { read: false, openable: true })).toBe(true)
    expect(isAllowedBy(when, { read: true, openable: true })).toBe(false)
    expect(isAllowedBy(when, { read: false, openable: false })).toBe(false)
  })

  test('does not change the condition or the record', () => {
    const when = Object.freeze({ read: false })
    const record = Object.freeze({ read: false })
    expect(isAllowedBy(when, record)).toBe(true)
    expect(when).toEqual({ read: false })
    expect(record).toEqual({ read: false })
  })
})
