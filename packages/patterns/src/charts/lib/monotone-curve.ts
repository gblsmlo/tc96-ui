import type { ChartCurve } from '@tanstack/charts'

type Point = readonly [x: number, y: number]

function secant(from: Point, to: Point): number {
  return to[0] === from[0] ? 0 : (to[1] - from[1]) / (to[0] - from[0])
}

/**
 * Slope at each point by Steffen's method, which never leaves the range of the
 * two neighbors, so the curve shows no peak the data does not have.
 */
function tangents(points: readonly Point[]): number[] {
  const slopes = points
    .slice(1)
    .map((point, index) => secant(points[index] as Point, point))
  const inner = points.slice(1, -1).map((point, index) => {
    const [before, after] = [
      slopes[index] as number,
      slopes[index + 1] as number,
    ]
    if (before * after <= 0) return 0
    const left = point[0] - (points[index] as Point)[0]
    const right = (points[index + 2] as Point)[0] - point[0]
    const weighted = (before * right + after * left) / (left + right)
    return (
      Math.sign(before) *
      2 *
      Math.min(Math.abs(before), Math.abs(after), Math.abs(weighted) / 2)
    )
  })
  const first = slopes[0] as number
  const last = slopes[slopes.length - 1] as number
  return [
    inner.length ? (3 * first - (inner[0] as number)) / 2 : first,
    ...inner,
    inner.length ? (3 * last - (inner[inner.length - 1] as number)) / 2 : last,
  ]
}

function segments(points: readonly Point[]): string {
  if (points.length < 2) return ''
  const slopes = tangents(points)
  return points
    .slice(1)
    .map(([x, y], index) => {
      const [fromX, fromY] = points[index] as Point
      const third = (x - fromX) / 3
      return `C${fromX + third},${fromY + third * (slopes[index] as number)},${x - third},${y - third * (slopes[index + 1] as number)},${x},${y}`
    })
    .join('')
}

/** Smooth curve for lines and areas that never overshoots the data. */
export const monotoneCurve: ChartCurve = {
  area: (top, bottom) => {
    const [start] = top
    const back = [...bottom].reverse()
    const [turn] = back
    if (!start || !turn) return ''
    return `M${start}${segments(top)}L${turn}${segments(back)}Z`
  },
  line: (points) => {
    const [start] = points
    if (!start) return ''
    return points.length === 1 ? `M${start}h0` : `M${start}${segments(points)}`
  },
}
