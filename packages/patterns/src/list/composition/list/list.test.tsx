import { expect, test } from 'bun:test'
import { renderToStaticMarkup } from 'react-dom/server'
import type { ListProps } from '../../core'
import { List } from './list'

const draw = (props: Partial<ListProps> = {}) =>
  renderToStaticMarkup(<List title="Quarterly report" {...props} />)

test('draws only the parts it is given', () => {
  const alone = draw()
  for (const slot of [
    'list-leading',
    'icon-frame',
    'list-description',
    'list-actions',
  ])
    expect(alone).not.toContain(`data-slot="${slot}"`)

  const full = draw({
    actions: 'Open',
    description: 'Updated 2 hours ago',
    icon: <i />,
    leading: 'Pick',
  })
  for (const slot of [
    'list-leading',
    'icon-frame',
    'list-description',
    'list-actions',
  ])
    expect(full).toContain(`data-slot="${slot}"`)
})

test('hides the icon frame from assistive technology', () => {
  expect(
    /<[^>]*data-slot="icon-frame"[^>]*>/.exec(draw({ icon: <i /> }))?.[0],
  ).toContain('aria-hidden="true"')
})

test('media takes the place of the icon frame', () => {
  const html = draw({ icon: <i />, media: <b data-own="" /> })

  expect(html).toContain('data-own')
  expect(html).not.toContain('data-slot="icon-frame"')
})

test('render turns the whole row into the element it gives', () => {
  const html = draw({ render: <a href="#report" /> })

  expect(html).toMatch(/^<a [^>]*>/)
  expect(html).toMatch(/^<a [^>]*href="#report"/)
  expect(html).toMatch(/^<a [^>]*data-slot="list"/)
})
