import type { ChartTheme } from '@tanstack/charts'

const tokenCount = 5

/** Color token of a series or slice by position; repeats after the fifth. */
export function chartColor(index: number): string {
  return `var(--chart-${(index % tokenCount) + 1})`
}

export const chartColors: readonly string[] = Array.from(
  { length: tokenCount },
  (_, index) => chartColor(index),
)

export const chartTheme: Partial<ChartTheme> = {
  foreground: 'var(--foreground)',
  grid: 'var(--border)',
  muted: 'var(--muted-foreground)',
  palette: chartColors,
}

export const gridLine = {
  stroke: 'var(--border)',
  strokeDasharray: '3 3',
  strokeOpacity: 1,
}
