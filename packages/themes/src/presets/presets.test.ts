import { expect, test } from 'bun:test'
import { webFonts } from '../fonts/stacks'
import { colorGroups, surfaceShadows } from '@tc96/tokens'
import { defaultPreset, presets } from '.'

test('every preset has a unique kebab-case name', () => {
  const names = presets.map((preset) => preset.name)
  expect(new Set(names).size).toBe(names.length)
  for (const name of names) expect(name).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/)
})

test('the default preset defines every token the others may leave out', () => {
  for (const mode of ['light', 'dark'] as const)
    for (const group of ['status', 'component'] as const)
      expect(Object.keys(defaultPreset[mode][group] ?? {}).sort()).toEqual(
        [...colorGroups[group]].sort(),
      )
  expect(
    defaultPreset.light.destructive['destructive-foreground'],
  ).toBeDefined()
  for (const mode of ['light', 'dark'] as const)
    for (const [group, token] of Object.entries(surfaceShadows))
      expect(
        (defaultPreset[mode] as Record<string, Record<string, string>>)[
          group
        ]?.[token],
      ).toBeDefined()
  expect(defaultPreset.other?.radius).toBeDefined()
  expect(defaultPreset.typography?.['font-sans']).toBeDefined()
})

test('a preset loads only web fonts its stacks name first', () => {
  for (const preset of presets) {
    const { typography = {} } = preset
    const named = webFonts([typography['font-sans'], typography['font-mono']])
    for (const font of preset.fonts ?? []) expect(named).toContain(font)
  }
})

const finpleTones = presets.filter((preset) => preset.name.startsWith('finple'))

function contrast(a: string, b: string) {
  const [dark = 0, light = 0] = [a, b]
    .map((hex) => {
      const [red = 0, green = 0, blue = 0] = [1, 3, 5].map((at) => {
        const channel = Number.parseInt(hex.slice(at, at + 2), 16) / 255
        return channel <= 0.04045
          ? channel / 12.92
          : ((channel + 0.055) / 1.055) ** 2.4
      })
      return 0.2126 * red + 0.7152 * green + 0.0722 * blue
    })
    .sort((x, y) => x - y)
  return (light + 0.05) / (dark + 0.05)
}

test('the six finple tones share the warnings, the type and the radius', () => {
  const [first, ...others] = finpleTones
  expect(others).toHaveLength(5)
  for (const tone of others) {
    expect(tone.typography).toEqual(first?.typography)
    expect(tone.other).toEqual(first?.other)
    for (const mode of ['light', 'dark'] as const) {
      expect(tone[mode].status).toEqual(first?.[mode].status)
      expect(tone[mode].destructive).toEqual(first?.[mode].destructive)
    }
  }
})

test('the text of every finple tone reaches 4.5:1', () => {
  for (const tone of finpleTones)
    for (const mode of ['light', 'dark'] as const) {
      const colors = tone[mode]
      const muted = colors.muted['muted-foreground']
      const pairs = [
        [colors.primary['primary-foreground'], colors.primary.primary],
        [colors.sidebar['sidebar-foreground'], colors.sidebar.sidebar],
        [muted, colors.base.background],
        [muted, colors.card.card],
        [muted, colors.popover.popover],
        [muted, colors.secondary.secondary],
      ] as const
      for (const [text, surface] of pairs)
        expect(
          contrast(text, surface),
          `${tone.name} ${mode} ${text} on ${surface}`,
        ).toBeGreaterThanOrEqual(4.5)
    }
})
