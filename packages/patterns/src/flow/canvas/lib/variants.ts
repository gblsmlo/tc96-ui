import { cva } from 'class-variance-authority'

export const flowCanvasClassName =
  'relative isolate flex size-full min-h-80 min-w-0 flex-col overflow-hidden bg-background outline-none' +
  String.raw` data-[placing]:[&_.react-flow\_\_renderer_*]:cursor-crosshair!`

export const flowCanvasFlowClassName =
  '[--xy-attribution-background-color:transparent] [--xy-background-pattern-dots-color:var(--color-border)] [--xy-connectionline-stroke:var(--color-primary)] [--xy-edge-stroke:var(--color-muted-foreground)] [--xy-minimap-background-color:var(--color-card)] [--xy-minimap-mask-background-color:color-mix(in_oklab,var(--color-background)_72%,transparent)] [--xy-minimap-node-background-color:var(--color-muted-foreground)]' +
  String.raw` [&_.react-flow\_\_attribution_a]:text-muted-foreground!`

export const flowCanvasEmptyClassName =
  'pointer-events-none absolute inset-0 z-10 flex items-center justify-center'

export const flowStepNodeClassName =
  'transition-shadow group-focus-visible/step:ring-2 group-focus-visible/step:ring-ring'

export const flowStepNodeIconVariants = cva('', {
  defaultVariants: { kind: 'action' },
  variants: {
    kind: {
      action: 'border border-border bg-transparent text-foreground',
      condition: 'border border-border bg-transparent text-foreground',
      trigger: 'bg-primary text-primary-foreground',
    },
  },
})

export const flowHandleClassName =
  'size-2.5! border-2! border-background! bg-muted-foreground!'

export const flowNodeAddLeafClassName =
  'nodrag nopan absolute start-1/2 top-full mt-2 -translate-x-1/2'

export const flowEdgePathVariants = cva(
  'stroke-2! motion-reduce:animate-none!',
  {
    defaultVariants: { taken: false },
    variants: {
      taken: {
        false: 'stroke-muted-foreground!',
        true: 'stroke-primary!',
      },
    },
  },
)

export const flowEdgeLabelClassName =
  'nodrag nopan pointer-events-auto absolute flex items-center gap-1'

export const flowEdgeControlsClassName = 'group/edge relative flex items-center'

export const flowEdgeRemoveClassName =
  'absolute start-full ps-1 opacity-0 transition-opacity group-focus-within/edge:opacity-100 group-hover/edge:opacity-100 pointer-coarse:opacity-100'

export const flowEdgeButtonClassName = 'flex rounded-lg bg-card'

export const flowEdgeSurfaceClassName = 'bg-card dark:bg-card'

export const flowInsertPointVariants = cva(
  'pointer-events-none flex items-center justify-center rounded-full border-2 border-background bg-primary text-primary-foreground transition-[width,height] duration-normal',
  {
    defaultVariants: { active: false, beside: false },
    variants: {
      active: {
        false: 'size-4',
        true: 'size-10 ring-4 ring-primary/32',
      },
      beside: {
        false: '',
        true: 'absolute bottom-full start-1/2 mb-1 -translate-x-1/2',
      },
    },
  },
)

export const flowDragPreviewLayerClassName =
  'pointer-events-none fixed inset-0 z-overlay overflow-hidden'

export const flowDragPreviewClassName =
  'invisible absolute start-0 top-0 w-64 origin-top-left'

export const flowControlsPanelClassName =
  'm-4 flex flex-wrap items-center gap-2 rounded-xl border bg-card p-1 text-card-foreground shadow-(shadow:--card-shadow)'

export const flowPlacingBarClassName =
  'm-4 flex max-w-[calc(100%-2rem)] flex-wrap items-center justify-center gap-x-3 gap-y-1 rounded-xl border bg-card py-1 ps-4 pe-1 text-card-foreground text-sm shadow-(shadow:--card-shadow)'

export const flowMinimapClassName =
  'm-4 hidden overflow-hidden rounded-xl border! shadow-(shadow:--card-shadow) md:block'

export const flowShortcutRowClassName =
  'flex items-center justify-between gap-6 text-sm'
