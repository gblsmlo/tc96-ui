import { expect, test } from 'bun:test'
import { renderToStaticMarkup } from 'react-dom/server'
import { statusTypes } from '../core'
import { StatusBadge } from './status-badge'

const draw = (status?: (typeof statusTypes)[number]) =>
  renderToStaticMarkup(<StatusBadge status={status}>Any text</StatusBadge>)

test('without a type the badge is neutral and has no icon', () => {
  expect(draw()).toContain('data-status="default"')
  expect(draw()).not.toContain('<svg')
})

test('every other type has its own icon, hidden from assistive technology', () => {
  const icons = statusTypes
    .filter((type) => type !== 'default')
    .map((type) => draw(type).match(/<svg.*<\/svg>/)?.[0])

  expect(new Set(icons).size).toBe(statusTypes.length - 1)
  for (const icon of icons) expect(icon).toContain('aria-hidden="true"')
})
