import type { SidePanelSide } from '../core'

export interface SidePanelBounds {
  max: number
  min: number
}

const keyStep = 16

export function clampSize(size: number, { max, min }: SidePanelBounds): number {
  return Math.round(Math.min(max, Math.max(min, size)))
}

/** The width after the edge moves `distance` pixels to the right of the screen. */
export function movedSize(
  size: number,
  distance: number,
  side: SidePanelSide,
  bounds: SidePanelBounds,
): number {
  return clampSize(side === 'left' ? size + distance : size - distance, bounds)
}

/** The width a key asks for, or `undefined` when the key does not resize. */
export function keyedSize(
  size: number,
  key: string,
  side: SidePanelSide,
  bounds: SidePanelBounds,
): number | undefined {
  if (key === 'Home') return bounds.min
  if (key === 'End') return bounds.max
  if (key === 'ArrowLeft') return movedSize(size, -keyStep, side, bounds)
  if (key === 'ArrowRight') return movedSize(size, keyStep, side, bounds)
  return undefined
}
