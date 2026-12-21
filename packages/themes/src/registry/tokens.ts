import { twincan } from '../presets/twincan'
import type { ThemeOther, ThemePreset, ThemeTypography } from '../schema/theme'
import { colorEntries, resolvePreset } from './resolve'

export type PresetTokens = {
  light: Record<string, string>
  dark: Record<string, string>
  typography: ThemeTypography
  other: ThemeOther
}

/** The tokens of a preset as plain data, the ones it leaves out taken from `base`. Values are the strings the CSS carries. */
export function presetTokens(
  preset: ThemePreset,
  base: ThemePreset = twincan,
): PresetTokens {
  const { light, dark, typography, other } = resolvePreset(preset, base)
  return {
    light: Object.fromEntries(colorEntries(light)),
    dark: Object.fromEntries(colorEntries(dark)),
    typography,
    other,
  }
}
