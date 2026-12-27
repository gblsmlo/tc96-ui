import { cva } from 'class-variance-authority'

export const sidePanelVariants = cva('flex min-h-0 shrink-0 flex-col', {
  compoundVariants: [
    { className: 'border-r', side: 'left', variant: 'fixed' },
    { className: 'border-l', side: 'right', variant: 'fixed' },
    { className: 'left-4', side: 'left', variant: 'floating' },
    { className: 'right-4', side: 'right', variant: 'floating' },
  ],
  variants: {
    side: { left: '', right: '' },
    variant: {
      fixed: 'relative max-w-full',
      floating:
        'absolute inset-y-4 z-10 max-w-[calc(100%-2rem)] rounded-2xl border bg-popover text-popover-foreground shadow-(shadow:--popover-shadow)',
    },
  },
})

export const sidePanelHandleVariants = cva(
  "absolute z-10 w-3 cursor-ew-resize touch-none select-none outline-none after:absolute after:inset-y-0 after:left-1/2 after:w-0.5 after:-translate-x-1/2 after:rounded-full after:transition-colors after:content-[''] hover:after:bg-ring focus-visible:after:bg-ring data-resizing:after:bg-ring",
  {
    variants: {
      side: { left: '-right-1.5', right: '-left-1.5' },
      variant: { fixed: 'inset-y-0', floating: 'inset-y-4' },
    },
  },
)
