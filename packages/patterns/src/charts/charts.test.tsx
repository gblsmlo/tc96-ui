import { describe, expect, test } from 'bun:test'
import { JSDOM } from 'jsdom'
import type { ReactElement } from 'react'
import { renderToString } from 'react-dom/server'
import { CategoryBarChart } from './category-bar-chart'
import { ChartLegend } from './chart-legend'
import { ScatterChart } from './scatter-chart'
import { Sparkline } from './sparkline'

const draw = (element: ReactElement) =>
  new JSDOM(renderToString(element)).window.document.body

const chartIn = (body: HTMLElement) => {
  const chart = body.querySelector('svg[role="img"]')
  if (!chart) throw new Error('No chart was drawn.')
  return chart
}

describe('Sparkline', () => {
  test('without a name it is hidden from assistive technology', () => {
    const chart = chartIn(draw(<Sparkline points={[1, 3, 2]} />))

    expect(chart.closest('[aria-hidden="true"]')).not.toBeNull()
  })

  test('with a name it is an image', () => {
    const chart = chartIn(
      draw(<Sparkline ariaLabel="Orders by week" points={[1, 3, 2]} />),
    )

    expect(chart.getAttribute('aria-label')).toBe('Orders by week')
    expect(chart.closest('[aria-hidden="true"]')).toBeNull()
  })

  test('one point is no trend, so nothing is drawn', () => {
    expect(draw(<Sparkline points={[1]} />).childElementCount).toBe(0)
  })
})

describe('CategoryBarChart', () => {
  const drawChannels = (values: Record<string, number>) =>
    draw(
      <CategoryBarChart
        ariaLabel="Revenue by channel"
        data={Object.keys(values)}
        formatValue={(value) => `$${value}`}
        getKey={(channel) => channel}
        label={(channel) => channel}
        value={(channel) => values[channel] ?? 0}
      />,
    )

  test('writes the name and the value of each category', () => {
    const written = [
      ...drawChannels({ Online: 20, Stores: 10 }).querySelectorAll('text'),
    ].map((text) => text.textContent)

    expect(written).toEqual(['$20', '$10', 'Online', 'Stores'])
  })

  test('grows by one row per category', () => {
    const heightOf = (body: HTMLElement) =>
      Number(chartIn(body).getAttribute('viewBox')?.split(' ')[3])
    const two = heightOf(drawChannels({ Online: 20, Stores: 10 }))
    const three = heightOf(drawChannels({ Online: 20, Phone: 5, Stores: 10 }))

    expect(three - two).toBe(36)
  })
})

test('ScatterChart is an image with the name it receives', () => {
  const chart = chartIn(
    draw(
      <ScatterChart
        ariaLabel="Retention by revenue"
        color={() => 'SMB'}
        data={[1, 2]}
        getKey={(account) => account}
        size={() => 1}
        x={(account) => account}
        y={(account) => account}
      />,
    ),
  )

  expect(chart.getAttribute('aria-label')).toBe('Retention by revenue')
})

test('ChartLegend writes a value only for the series that has one', () => {
  const entries = draw(
    <ChartLegend
      items={[
        { color: 'red', id: 'online', label: 'Online', value: '$20' },
        { color: 'blue', id: 'stores', label: 'Stores' },
      ]}
    />,
  ).querySelectorAll('li')

  expect([...entries].map((entry) => entry.textContent)).toEqual([
    'Online$20',
    'Stores',
  ])
})

test('ChartLegend keeps one line only when asked', () => {
  const layoutOf = (element: ReactElement) =>
    draw(element).querySelector('ul')?.dataset.layout

  expect(layoutOf(<ChartLegend items={[]} />)).toBe('wrap')
  expect(layoutOf(<ChartLegend items={[]} layout="row" />)).toBe('row')
})
