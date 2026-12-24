import { expect, test } from 'bun:test'
import { renderToStaticMarkup } from 'react-dom/server'
import { FlowCard, type FlowCardProps, FlowCardTitle } from './flow-card'

const draw = (props: FlowCardProps = {}) =>
  renderToStaticMarkup(
    <FlowCard {...props}>
      <FlowCardTitle>Send e-mail</FlowCardTitle>
    </FlowCard>,
  )

test('the card is an article that keeps the card slot of the theme', () => {
  expect(draw()).toMatch(/^<article [^>]*data-slot="card"/)
})

test('selected is reported in data-state', () => {
  expect(draw()).not.toContain('data-state')
  expect(draw({ selected: true })).toContain('data-state="selected"')
})
