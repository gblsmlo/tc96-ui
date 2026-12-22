import { layers } from './layers'
import { durations, easings } from './motion'
import { colorTokens } from './tokens'

const radiusScale: [string, string][] = [
  ['sm', 'calc(var(--radius) - 4px)'],
  ['md', 'calc(var(--radius) - 2px)'],
  ['lg', 'var(--radius)'],
  ['xl', 'calc(var(--radius) + 4px)'],
  ['2xl', 'calc(var(--radius) * 1.8)'],
  ['3xl', 'calc(var(--radius) * 2.2)'],
  ['4xl', 'calc(var(--radius) * 2.6)'],
]

const utilityTokens = colorTokens.filter((token) => token !== 'switch-track')

const block = (selector: string, entries: string[], indent = '') =>
  `${indent}${selector} {\n${entries.map((entry) => `${indent}  ${entry}`).join('\n')}\n${indent}}`

/** The `@theme inline` block that turns the theme tokens into Tailwind utilities. */
export function tailwindThemeInlineCss(): string {
  return block('@theme inline', [
    ...utilityTokens.map((token) => `--color-${token}: var(--${token});`),
    ...radiusScale.map(([size, value]) => `--radius-${size}: ${value};`),
  ])
}

// Tailwind reads z-index, duration and easing classes from these namespaces,
// so z-overlay, duration-normal and ease-spring need no custom utility.
/** The `@theme` block of the fixed tokens, and the reduced motion rule that zeroes every duration. */
export function tailwindFixedThemeCss(): string {
  const durationEntries = Object.entries(durations).map(
    ([name, value]) => `--transition-duration-${name}: ${value};`,
  )
  const theme = block('@theme', [
    ...Object.entries(layers).map(
      ([name, value]) => `--z-index-${name}: ${value};`,
    ),
    ...durationEntries,
    `--default-transition-duration: ${durations.fast};`,
    ...Object.entries(easings).map(
      ([name, value]) => `--ease-${name}: ${value};`,
    ),
    `--default-transition-timing-function: ${easings['in-out']};`,
  ])
  const reduced = `@media (prefers-reduced-motion: reduce) {\n${block(
    ':root',
    [
      ...Object.keys(durations).map(
        (name) => `--transition-duration-${name}: 0ms;`,
      ),
      '--default-transition-duration: 0ms;',
    ],
    '  ',
  )}\n}`
  return `${theme}\n\n${reduced}`
}

/** Every Tailwind block a theme stylesheet carries. */
export function tailwindThemeCss(): string {
  return `${tailwindThemeInlineCss()}\n\n${tailwindFixedThemeCss()}`
}
