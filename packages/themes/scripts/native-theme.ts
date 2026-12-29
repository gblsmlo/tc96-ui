import { colorTokens, shadowTokens } from '@tc96/tokens'
import palette from 'tailwindcss/colors'
import { presetTokens, type ThemePreset } from '../src'

export type NativeVariables = Record<string, number | string>
export type NativeTheme = { light: NativeVariables; dark: NativeVariables }

const rem = 16

const tailwindTheme = await Bun.file(
  Bun.resolveSync('tailwindcss/theme.css', import.meta.dir),
).text()

const shadowScale = new Map(
  [...tailwindTheme.matchAll(/^\s*--(shadow-[\w-]+):\s*([^;]+);/gm)].map(
    ([, name = '', shadow = '']) => [name, shadow],
  ),
)

function paletteColor(name: string): string | undefined {
  const [, family = '', shade] = /^color-([a-z]+)(?:-(\d+))?$/.exec(name) ?? []
  const color = (palette as Record<string, string | Record<string, string>>)[
    family
  ]
  if (typeof color === 'string') return shade ? undefined : color
  return shade ? color?.[shade] : undefined
}

/** A token value as `#rrggbb` or `#rrggbbaa`: React Native reads no `var()`, `--alpha()`, `color-mix()` or `oklch()`. */
export function resolveColor(
  value: string,
  tokens: Record<string, string>,
): string {
  const seen = new Set<string>()
  let color = value
  for (
    let reference = /var\(--([\w-]+)\)/.exec(color);
    reference;
    reference = /var\(--([\w-]+)\)/.exec(color)
  ) {
    const [expression, name = ''] = reference
    const target = paletteColor(name) ?? tokens[name]
    if (!target || seen.has(`${name} in ${color}`))
      throw new Error(`${value} reads --${name}, which has no color`)
    seen.add(`${name} in ${color}`)
    color = color.replaceAll(expression, target)
  }
  // Tailwind compiles --alpha() to this same color-mix().
  color = color.replace(
    /^--alpha\((.+) \/ ([\d.]+%)\)$/,
    'color-mix(in oklab, $1 $2, transparent)',
  )
  const channels = Bun.color(color, '[rgba]')
  if (!channels) throw new Error(`${value} is not a color`)
  const [red, green, blue, alpha] = channels
  return `#${(alpha === 255 ? [red, green, blue] : channels)
    .map((channel) => channel.toString(16).padStart(2, '0'))
    .join('')}`
}

/** A shadow with each of its colors as `#rrggbbaa`. A reference to Tailwind's shadow scale becomes its value. */
export const resolveShadow = (
  value: string,
  tokens: Record<string, string>,
): string =>
  value
    .replace(
      /var\(--(shadow-[\w-]+)\)/g,
      (reference, name: string) => shadowScale.get(name) ?? reference,
    )
    .replace(/(?:--alpha|[\w-]+)\((?:[^()]|\([^()]*\))*\)/g, (color) =>
      resolveColor(color, tokens),
    )

/** `0.625rem` as the number of points a React Native style takes. */
export function resolveLength(value: string): number {
  const [, amount, unit] = /^([\d.]+)(rem|px)$/.exec(value) ?? []
  if (!amount) throw new Error(`${value} is not a length in rem or px`)
  return Number(amount) * (unit === 'rem' ? rem : 1)
}

/** The variables of a preset with final values, one set per mode. */
export function nativeTheme(
  preset: ThemePreset,
  base: ThemePreset,
): NativeTheme {
  const { light, dark, other } = presetTokens(preset, base)
  const radius = resolveLength(other.radius ?? '0px')
  const variables = (tokens: Record<string, string>): NativeVariables => ({
    ...Object.fromEntries(
      colorTokens.map((token) => [
        `--color-${token}`,
        resolveColor(tokens[token] ?? '', tokens),
      ]),
    ),
    ...Object.fromEntries(
      shadowTokens.map((token) => [
        `--${token}`,
        resolveShadow(tokens[token] ?? 'none', tokens),
      ]),
    ),
    '--radius-sm': Math.max(radius - 4, 0),
    '--radius-md': Math.max(radius - 2, 0),
    '--radius-lg': radius,
    '--radius-xl': radius + 4,
  })
  return { light: variables(light), dark: variables({ ...light, ...dark }) }
}

const declarations = (variables: NativeVariables, indent: string) =>
  Object.entries(variables)
    .map(
      ([name, value]) =>
        `${indent}${name}: ${typeof value === 'number' ? `${value}px` : value};`,
    )
    .join('\n')

/** The stylesheet an app imports after `tailwindcss` and `uniwind`. */
export function nativeThemeCss({ light, dark }: NativeTheme): string {
  return `@source "./";

@theme {
${declarations(light, '  ')}
}

@layer theme {
  :root {
    @variant light {
${declarations(light, '      ')}
    }

    @variant dark {
${declarations(dark, '      ')}
    }
  }
}
`
}
