import { describe, expect, test } from 'bun:test'
import { clampPage, pageRange } from './page-range'

describe('clampPage', () => {
  test('keeps a page inside the range', () => {
    expect(clampPage(2, 3)).toEqual({ lastPage: 3, page: 2 })
  })

  test('clamps below one and above the last page', () => {
    expect(clampPage(0, 3)).toEqual({ lastPage: 3, page: 1 })
    expect(clampPage(9, 3)).toEqual({ lastPage: 3, page: 3 })
  })

  test('treats no pages as one page', () => {
    expect(clampPage(9, 0)).toEqual({ lastPage: 1, page: 1 })
  })
})

describe('pageRange', () => {
  test('returns the first and last record of a full page', () => {
    expect(pageRange(2, 25, 57)).toEqual({ first: 26, last: 50, total: 57 })
  })

  test('stops the last page at the total', () => {
    expect(pageRange(3, 25, 57)).toEqual({ first: 51, last: 57, total: 57 })
  })

  test('reads zero of zero for an empty collection', () => {
    expect(pageRange(1, 25, 0)).toEqual({ first: 0, last: 0, total: 0 })
  })
})
