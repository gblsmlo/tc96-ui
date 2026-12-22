import { expect, test } from 'bun:test'
import { join } from 'node:path'
import { tailwindThemeCss } from '@tc96/tokens'

const stylesheet = join(
  import.meta.dir,
  '../../../../apps/example/packages/ui/src/styles.css',
)

const tokenEntries = (css: string) =>
  css
    .split('\n')
    .map((line) => line.trim())
    .filter((line) =>
      /^--(color|radius|z-index|transition-duration|default-transition|ease)-/.test(
        line,
      ),
    )
    .sort()

test('the example stylesheet maps the same tokens to Tailwind as tailwindThemeCss', async () => {
  const css = await Bun.file(stylesheet).text()
  expect(tokenEntries(css)).toEqual(tokenEntries(tailwindThemeCss()))
})

test('the example stylesheet zeroes every duration when reduced motion is asked', async () => {
  const css = await Bun.file(stylesheet).text()
  const start = css.indexOf('@media (prefers-reduced-motion: reduce)')
  expect(start).toBeGreaterThan(-1)
  const generated = tailwindThemeCss()
  const reduced = (text: string, from: number) =>
    text.slice(from, text.indexOf('\n}', from) + 2)
  expect(reduced(css, start)).toBe(
    reduced(
      generated,
      generated.indexOf('@media (prefers-reduced-motion: reduce)'),
    ),
  )
})
