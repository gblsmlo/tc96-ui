import {
  defaultPreset,
  type PresetTokens,
  presets,
  presetTokens,
} from '@tc96/themes'

export type { PresetTokens, ThemePreset } from '@tc96/themes'
export { presetTokens }

export const defaultPresetName = defaultPreset.name

/** The tokens of every preset, keyed by its name; the CSS of the same values is `@tc96/ui/tokens.css`. */
export const tokens: Record<string, PresetTokens> = Object.fromEntries(
  presets.map((preset) => [preset.name, presetTokens(preset, defaultPreset)]),
)
