import { expect, test } from 'bun:test'
import { defaultPreset, presets } from '../src'
import {
  nativeTheme,
  resolveColor,
  resolveLength,
  resolveShadow,
} from './native-theme'

test('resolves a reference to the Tailwind palette and to another token', () => {
  expect(resolveColor('var(--color-white)', {})).toBe('#ffffff')
  expect(resolveColor('var(--ring)', { ring: '#3a45b5' })).toBe('#3a45b5')
})

test('keeps the opacity of --alpha() in the last two digits', () => {
  expect(resolveColor('--alpha(var(--color-black) / 40%)', {})).toBe(
    '#00000066',
  )
})

test('mixes two colors', () => {
  expect(
    resolveColor('color-mix(in srgb, #ffffff 50%, var(--color-black))', {}),
  ).toBe('#808080')
})

test('resolves the color of each layer of a shadow', () => {
  expect(
    resolveShadow(
      '0 1px 2px 0 color-mix(in oklab, var(--shadow-color) 50%, transparent), 0 2px 4px -1px var(--shadow-color)',
      { 'shadow-color': '#000000' },
    ),
  ).toBe('0 1px 2px 0 #00000080, 0 2px 4px -1px #000000')
})

test('resolves a reference to the Tailwind shadow scale', () => {
  expect(resolveShadow('var(--shadow-xs)', {})).toBe('0 1px 2px 0 #0000000d')
})

test('refuses a token without a color', () => {
  expect(() => resolveColor('var(--missing)', {})).toThrow('--missing')
  expect(() => resolveColor('var(--a)', { a: 'var(--a)' })).toThrow('--a')
})

test('reads lengths in points', () => {
  expect(resolveLength('0.625rem')).toBe(10)
  expect(resolveLength('3px')).toBe(3)
  expect(() => resolveLength('1em')).toThrow('1em')
})

test('every preset has a final value for every variable in both modes', () => {
  for (const preset of presets) {
    const { light, dark } = nativeTheme(preset, defaultPreset)
    expect(Object.keys(dark)).toEqual(Object.keys(light))
    for (const [name, value] of Object.entries({ ...light, ...dark }))
      if (name.startsWith('--color-'))
        expect(value).toMatch(/^#(?:[\da-f]{6}|[\da-f]{8})$/)
      else if (name.endsWith('-shadow')) expect(value).not.toContain('(')
      else expect(value).toBeGreaterThanOrEqual(0)
  }
})
