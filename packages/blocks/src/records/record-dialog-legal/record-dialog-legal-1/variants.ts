import { cva } from 'class-variance-authority'

export const recordDialogLegal1Variants = cva('', {
  defaultVariants: { part: 'heading' },
  variants: {
    part: {
      backAtStart: 'sm:[&_[data-slot=dialog-footer-start]]:me-auto',
      description: 'font-normal text-muted-foreground',
      group: 'ms-11',
      heading: 'flex min-w-0 flex-1 items-start gap-3',
      hint: 'ms-2 text-muted-foreground text-xs',
      option:
        'flex w-full items-center gap-3 rounded-lg border bg-card p-3 text-left text-sm outline-none transition-colors hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring',
      optionBody: 'grid flex-1 gap-0.5',
      optionChevron: 'shrink-0 text-muted-foreground',
      optionTitle: 'font-medium',
      options: 'grid gap-2',
      party: 'grid gap-2 rounded-lg border p-3 text-sm',
      partyList: 'grid gap-2',
      partyActions: 'flex flex-wrap items-center gap-2',
      partyName: 'flex items-center gap-2 font-medium',
      sourceLine:
        'flex items-center justify-between gap-3 rounded-lg border px-3 py-2 text-sm',
      sourceList: 'grid gap-2',
      sourceState:
        'flex items-center gap-1.5 font-normal text-muted-foreground',
      summary: 'truncate font-normal text-muted-foreground',
      stack: 'grid grid-cols-[minmax(0,1fr)] gap-4',
      title: 'grid min-w-0 flex-1 gap-0.5',
    },
  },
})
