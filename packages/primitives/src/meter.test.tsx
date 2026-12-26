import { expect, test } from 'bun:test'
import {
  Meter,
  MeterFooter,
  MeterLabel,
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
