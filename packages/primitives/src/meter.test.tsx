import { expect, test } from 'bun:test'
import {
  Meter,
  MeterFooter,
  MeterIndicator,
  MeterLabel,
  MeterTrack,
  MeterValue,
} from '@tc96/primitives/meter'
import { renderToStaticMarkup } from 'react-dom/server'

const tagOf = (markup: string, slot: string) =>
  markup.match(new RegExp(`<[^>]*data-slot="${slot}"[^>]*>`))?.[0] ?? ''

const classesOf = (markup: string, slot: string) =>
  tagOf(markup, slot)
    .match(/class="([^"]*)"/)?.[1]
    ?.split(' ')

test('the label and the value keep their default look', () => {
  const markup = renderToStaticMarkup(
    <Meter value={60}>
      <MeterLabel>Storage used</MeterLabel>
      <MeterValue />
    </Meter>,
  )

  expect(tagOf(markup, 'meter-label')).toContain('data-variant="default"')
  expect(classesOf(markup, 'meter-label')).toEqual([
    'font-medium',
    'text-foreground',
    'text-sm',
  ])
  expect(tagOf(markup, 'meter-value')).toContain('data-variant="default"')
  expect(classesOf(markup, 'meter-value')).toEqual([
    'text-foreground',
    'text-sm',
    'tabular-nums',
  ])
})

test('the caption variant makes the label and the value small and muted', () => {
  const markup = renderToStaticMarkup(
    <Meter value={60}>
      <MeterLabel variant="caption">Storage used</MeterLabel>
      <MeterValue variant="caption" />
    </Meter>,
  )

  expect(tagOf(markup, 'meter-label')).toContain('data-variant="caption"')
  expect(classesOf(markup, 'meter-label')).toEqual([
    'text-muted-foreground',
    'text-xs',
  ])
  expect(tagOf(markup, 'meter-value')).toContain('data-variant="caption"')
  expect(classesOf(markup, 'meter-value')).toEqual([
    'text-muted-foreground',
    'text-xs',
    'tabular-nums',
  ])
})

test('the footer is a row that spreads its children', () => {
  const markup = renderToStaticMarkup(<MeterFooter>60%</MeterFooter>)

  expect(classesOf(markup, 'meter-footer')).toEqual([
    'flex',
    'items-center',
    'justify-between',
    'gap-2',
  ])
})

const segmentsOf = (markup: string) =>
  [...markup.matchAll(/<span[^>]*data-slot="meter-segment"[^>]*>/g)].map(
    ([tag]) => tag,
  )

const filledIn = (markup: string) =>
  segmentsOf(markup).filter((tag) => tag.includes('data-filled="true"')).length

test.each([
  { filled: 0, max: 5, min: 0, value: 0 },
  { filled: 3, max: 5, min: 0, value: 3 },
  { filled: 5, max: 5, min: 0, value: 9 },
  { filled: 1, max: 80, min: 20, value: 35 },
  { filled: 0, max: 5, min: 5, value: 5 },
])(
  'the segmented variant fills $filled of 5 steps for $value in $min to $max',
  ({ filled, max, min, value }) => {
    const markup = renderToStaticMarkup(
      <Meter
        aria-label="Steps"
        max={max}
        min={min}
        segments={5}
        value={value}
        variant="segmented"
      />,
    )

    expect(segmentsOf(markup)).toHaveLength(5)
    expect(filledIn(markup)).toBe(filled)
  },
)

test.each([
  { fill: 'bg-primary', height: 'h-2', props: {} },
  {
    fill: 'bg-success',
    height: 'h-1.5',
    props: { size: 'sm', tone: 'success' },
  },
] as const)(
  'the default bar has the fill $fill and the height $height for $props',
  ({ fill, height, props }) => {
    const markup = renderToStaticMarkup(
      <Meter aria-label="Steps" value={60} {...props} />,
    )

    expect(classesOf(markup, 'meter-track')).toContain(height)
    expect(classesOf(markup, 'meter-indicator')).toContain(fill)
  },
)

test('the tone of a segmented meter colours only the filled steps', () => {
  const markup = renderToStaticMarkup(
    <Meter
      aria-label="Steps"
      max={3}
      segments={3}
      tone="destructive"
      value={2}
      variant="segmented"
    />,
  )

  expect(segmentsOf(markup).map((tag) => tag.match(/bg-[a-z]+/)?.[0])).toEqual([
    'bg-destructive',
    'bg-destructive',
    'bg-input',
  ])
})

test('the class of a segmented indicator colours only the filled steps', () => {
  const markup = renderToStaticMarkup(
    <Meter aria-label="Steps" max={5} value={3}>
      <MeterTrack>
        <MeterIndicator
          className="bg-success"
          segments={5}
          variant="segmented"
        />
      </MeterTrack>
    </Meter>,
  )

  expect(segmentsOf(markup).map((tag) => tag.match(/bg-[a-z]+/)?.[0])).toEqual([
    'bg-success',
    'bg-success',
    'bg-success',
    'bg-input',
    'bg-input',
  ])
})
