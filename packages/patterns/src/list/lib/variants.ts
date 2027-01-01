import { cva } from 'class-variance-authority'

export const listRootVariants = cva(
  'flex w-full min-w-0 items-center gap-3 px-3 py-3 text-start outline-none transition-colors focus-visible:ring-2 focus-visible:ring-ring [:is(a,button,label)&]:cursor-pointer [:is(a,button,label)&]:hover:bg-muted/50',
  {
    defaultVariants: { variant: 'outline' },
    variants: {
      variant: {
        grouped:
          'rounded-lg border focus-visible:ring-inset not-first:rounded-t-none not-first:border-t-0 not-last:rounded-b-none [label&]:has-data-checked:bg-muted/50',
        outline: 'rounded-lg border [label&]:has-data-checked:border-primary',
        plain: '',
      },
    },
  },
)

export const listContentClassName = 'flex min-w-0 flex-1 flex-col'

export const listDescriptionClassName = 'line-clamp-2'

export const listLeadingClassName = 'flex shrink-0 items-center'

export const listActionsClassName = 'flex shrink-0 items-center gap-1'
