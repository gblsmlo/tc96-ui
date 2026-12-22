import { expect, test } from 'bun:test'
import { presets } from '../presets'
import { claude } from '../presets/claude'
import { twincan } from '../presets/twincan'
import { presetCss } from './css'
import { resolvePreset } from './resolve'
import { presetTokens } from './tokens'

const customProperties = (rule: string) =>
  Object.fromEntries(
    [...rule.matchAll(/^ {2}--([\w-]+): (.*);$/gm)].map((match) => [
      match[1],
      match[2],
    ]),
  )

for (const preset of presets) {
  test(`${preset.name} tokens match the custom properties of its CSS`, () => {
    const [lightRule = '', darkRule = ''] = presetCss(
      resolvePreset(preset, twincan),
      'root',
    ).split('\n\n')
    const tokens = presetTokens(preset, twincan)
    const { 'letter-spacing': _spacing, ...fonts } = tokens.typography
    expect({ ...tokens.light, ...fonts, ...tokens.other }).toEqual(
      customProperties(lightRule),
    )
    expect(tokens.dark).toEqual(customProperties(darkRule))
  })
}

test('fills a preset without status or component tokens from twincan', () => {
  const { component: _light, ...light } = claude.light
  const { component: _dark, ...dark } = claude.dark
  const tokens = presetTokens({ ...claude, light, dark }, twincan)
  expect(tokens.light.info).toBe(twincan.light.status?.info)
  expect(tokens.light.code).toBe(twincan.light.component?.code)
  expect(tokens.dark['switch-track']).toBe(
    twincan.dark.component?.['switch-track'],
  )
})
