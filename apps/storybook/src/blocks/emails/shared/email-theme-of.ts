import {
  applyThemeStyles,
  defaultPreset,
  presets,
  resolvePreset,
} from '@tc96/themes'
import { emailTheme } from './email-theme.ts'

type EmailTheme = (typeof emailTheme)['theme']['extend']

const radiusOf: Record<keyof EmailTheme['borderRadius'], string> = {
  lg: 'var(--radius)',
  '2xl': 'calc(var(--radius) * 1.8)',
}

/** The colors and the radius of the light mode of a theme, in place of the ones of Twincan. */
export function emailThemeOf(name: unknown): typeof emailTheme {
  const preset = presets.find((item) => item.name === name) ?? defaultPreset
  const probe = document.createElement('div')
  applyThemeStyles(probe, resolvePreset(preset, defaultPreset), 'light')
  document.body.append(probe)

  const canvas = document.createElement('canvas')
  canvas.width = 1
  canvas.height = 1
  const context = canvas.getContext('2d', { willReadFrequently: true })
  const paint = (token: string) => {
    if (!context) return
    probe.style.color = `var(--${token})`
    context.fillStyle = getComputedStyle(probe).color
    context.fillRect(0, 0, 1, 1)
  }
  // Mail clients differ on transparent colors, so each one is painted over the card.
  const hexOf = (token: string) => {
    paint('card')
    paint(token)
    const channels = context?.getImageData(0, 0, 1, 1).data.slice(0, 3) ?? []
    return `#${Array.from(channels, (channel) => channel.toString(16).padStart(2, '0')).join('')}`
  }
  const lengthOf = (value: string) => {
    probe.style.borderTopLeftRadius = value
    return getComputedStyle(probe).borderTopLeftRadius
  }

  const extend = {
    borderRadius: Object.fromEntries(
      Object.entries(radiusOf).map(([size, value]) => [size, lengthOf(value)]),
    ) as EmailTheme['borderRadius'],
    colors: Object.fromEntries(
      Object.keys(emailTheme.theme.extend.colors).map((token) => [
        token,
        hexOf(token),
      ]),
    ) as EmailTheme['colors'],
  }
  probe.remove()
  return { ...emailTheme, theme: { extend } }
}
