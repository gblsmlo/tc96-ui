import type { FlowDirection } from '@tc96/ui/patterns'
import type { CanvasRunName } from './canvas-variants.ts'

export interface CanvasControls {
  controls: boolean
  direction: FlowDirection
  edgeControls: boolean
  empty: boolean
  loading: boolean
  locked: boolean
  minimap: boolean
  run: CanvasRunName
  selected: boolean
  shortcuts: boolean
  stepMenu: boolean
}

export const canvasControlArgs: CanvasControls = {
  controls: true,
  direction: 'horizontal',
  edgeControls: false,
  empty: false,
  loading: false,
  locked: false,
  minimap: true,
  run: 'last-run',
  selected: false,
  shortcuts: true,
  stepMenu: false,
}
