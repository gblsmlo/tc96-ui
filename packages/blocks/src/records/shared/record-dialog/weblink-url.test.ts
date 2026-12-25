import { describe, expect, test } from 'bun:test'
import {
  isWeblinkUrl,
  normalizeWeblinkUrl,
  weblinkNameOf,
  weblinkSiteOf,
} from './weblink-url'

describe('normalizeWeblinkUrl', () => {
  test('adds https to an address typed without a scheme', () => {
    expect(normalizeWeblinkUrl('  exemplo.com.br/a ')).toBe(
      'https://exemplo.com.br/a',
    )
  })

  test('keeps the scheme the user typed', () => {
    expect(normalizeWeblinkUrl('http://exemplo.com.br')).toBe(
      'http://exemplo.com.br',
    )
  })

  test('leaves an empty field empty', () => {
    expect(normalizeWeblinkUrl('   ')).toBe('')
  })
})

describe('isWeblinkUrl', () => {
  test('accepts an http or https address with a domain', () => {
    expect(isWeblinkUrl('https://exemplo.com.br')).toBe(true)
    expect(isWeblinkUrl('http://exemplo.com.br/x?y=1')).toBe(true)
  })

  test('refuses another scheme, a host with no domain and text', () => {
    expect(isWeblinkUrl('ftp://exemplo.com.br')).toBe(false)
    expect(isWeblinkUrl('https://exemplo')).toBe(false)
    expect(isWeblinkUrl('')).toBe(false)
    expect(isWeblinkUrl('não é um endereço')).toBe(false)
  })
})

describe('weblinkNameOf', () => {
  const url = 'https://www.exemplo.com.br/artigo'

  test('keeps the name the user typed', () => {
    expect(weblinkNameOf(' Contrato ', { title: 'Prévia' }, url)).toBe(
      'Contrato',
    )
  })

  test('falls back to the preview title, then to the site', () => {
    expect(weblinkNameOf('', { title: 'Prévia' }, url)).toBe('Prévia')
    expect(weblinkNameOf('', null, url)).toBe('exemplo.com.br')
    expect(weblinkSiteOf(url)).toBe('exemplo.com.br')
  })
})
