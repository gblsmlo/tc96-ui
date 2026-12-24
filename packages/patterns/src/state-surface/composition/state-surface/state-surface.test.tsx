import { expect, test } from 'bun:test'
import { renderToStaticMarkup } from 'react-dom/server'
import { STATE_SURFACE_KINDS, type StateSurfaceProps } from '../../core'
import { StateSurface } from './state-surface'

const draw = (props: Partial<StateSurfaceProps>) =>
  renderToStaticMarkup(
    <StateSurface
      description="Nothing to show here."
      kind="empty"
      title="Nothing here"
      {...props}
    />,
  )

test('only an error and a missing permission interrupt a screen reader', () => {
  expect(
    STATE_SURFACE_KINDS.map((kind) => [
      kind,
      /role="(\w+)"/.exec(draw({ kind }))?.[1],
    ]),
  ).toEqual([
    ['empty', 'status'],
    ['no-result', 'status'],
    ['error', 'alert'],
    ['permission', 'alert'],
    ['not-found', 'status'],
  ])
})

test('each kind has its own icon, hidden from assistive technology', () => {
  const icons = STATE_SURFACE_KINDS.map((kind) => {
    const html = draw({ kind })
    expect(
      /<span[^>]*data-slot="icon-frame"[^>]*>|<div[^>]*data-slot="icon-frame"[^>]*>/.exec(
        html,
      )?.[0],
    ).toContain('aria-hidden="true"')
    return /<path d="([^"]+)"/.exec(html)?.[1]
  })

  expect(new Set(icons).size).toBe(STATE_SURFACE_KINDS.length)
})

test('icon replaces the one of the kind, and null takes the frame away', () => {
  const own = draw({ icon: <i data-own="" /> })

  expect(own).toContain('data-own')
  expect(own).not.toContain('<svg')
  expect(draw({ icon: null })).not.toContain('data-slot="icon-frame"')
})

test('the row of actions is drawn only with actions', () => {
  expect(draw({ actions: <button type="button">Retry</button> })).toContain(
    'data-slot="empty-content"',
  )
  expect(draw({})).not.toContain('data-slot="empty-content"')
})
