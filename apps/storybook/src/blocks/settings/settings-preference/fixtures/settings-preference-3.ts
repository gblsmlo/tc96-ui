import { themeOptions as presetThemes } from '@tc96/themes'

export const appearance = { mode: 'system', theme: 'twincan' }

export const modes = [
  { label: 'Sistema', value: 'system' },
  { label: 'Claro', value: 'light' },
  { label: 'Escuro', value: 'dark' },
]

export const colorThemes = presetThemes.map(({ source, title, value }) => ({
  label: title,
  source,
  value,
}))
