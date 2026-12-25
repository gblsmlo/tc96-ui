import {
  type FlowConnection,
  type FlowDirection,
  type FlowStep,
  flowStepNodeSize,
} from '../core'
import type { FlowPosition } from '../types'
import type { MeasuredSizes } from './to-react-flow'

const reach = 80
const [defaultWidth, defaultHeight] = flowStepNodeSize

export interface DropTargetOptions {
  connections: readonly FlowConnection[]
  direction: FlowDirection
  measured?: MeasuredSizes
  steps: readonly FlowStep[]
}

export function connectionMiddle(
  connection: FlowConnection,
  { direction, measured, steps }: Omit<DropTargetOptions, 'connections'>,
): FlowPosition | null {
  const source = steps.find((step) => step.id === connection.source)
  const target = steps.find((step) => step.id === connection.target)
  if (!source || !target) return null
  const sizeOf = (id: string) =>
    measured?.[id] ?? { height: defaultHeight, width: defaultWidth }
  const from = sizeOf(source.id)
  const to = sizeOf(target.id)
  return direction === 'horizontal'
    ? {
        x: (source.position.x + from.width + target.position.x) / 2,
        y:
          (source.position.y +
            from.height / 2 +
            target.position.y +
            to.height / 2) /
          2,
      }
    : {
        x:
          (source.position.x +
            from.width / 2 +
            target.position.x +
            to.width / 2) /
          2,
        y: (source.position.y + from.height + target.position.y) / 2,
      }
}

export function connectionAt(
  point: FlowPosition,
  { connections, ...options }: DropTargetOptions,
): FlowConnection | null {
  let nearest: FlowConnection | null = null
  let shortest = reach
  for (const connection of connections) {
    const middle = connectionMiddle(connection, options)
    if (!middle) continue
    const distance = Math.hypot(middle.x - point.x, middle.y - point.y)
    if (distance >= shortest) continue
    nearest = connection
    shortest = distance
  }
  return nearest
}

export function centeredStepPosition(
  { x, y }: FlowPosition,
  grid?: readonly [number, number],
): FlowPosition {
  const position = { x: x - defaultWidth / 2, y: y - defaultHeight / 2 }
  if (!grid) return position
  return {
    x: grid[0] * Math.round(position.x / grid[0]),
    y: grid[1] * Math.round(position.y / grid[1]),
  }
}
