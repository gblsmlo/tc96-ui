import { cva } from 'class-variance-authority'

export const recordDialogLegal2Variants = cva('', {
  variants: {
    part: {
      backAtStart: 'sm:[&_[data-slot=dialog-footer-start]]:me-auto',
      body: 'grid grid-cols-[minmax(0,1fr)] gap-4',
      card: 'grid gap-4 rounded-xl border bg-card p-4',
      cardFooter: '-mx-2 -mb-2 flex flex-wrap items-center justify-between',
      choice:
        'flex w-full cursor-pointer items-center gap-3 rounded-lg p-2 text-start text-sm outline-none hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring data-checked:bg-accent',
      choiceBody: 'grid min-w-0 flex-1 gap-0.5',
      choiceList: 'grid grid-cols-[minmax(0,1fr)] gap-1',
      hint: 'text-muted-foreground text-xs',
      muted: 'text-muted-foreground text-sm',
      notice:
        'flex flex-wrap items-center justify-between gap-2 rounded-xl border border-dashed p-4 text-muted-foreground text-sm',
      publication:
        'flex items-start gap-3 rounded-xl border bg-card p-3 text-sm',
      required: 'ms-auto shrink-0 ps-3 text-muted-foreground text-xs',
    },
  },
})

export const deadlineDayVariants = cva('min-w-0 flex-1 rounded-[2px]', {
  variants: {
    state: {
      counted: 'h-3.5 bg-foreground/70',
      fatal: 'h-5 bg-destructive',
      internal: 'h-5 bg-warning',
      published: 'h-1.5 bg-foreground/15',
      skipped: 'h-1.5 bg-foreground/15',
    },
  },
})
