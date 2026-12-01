import { cva } from 'class-variance-authority'

export const financeRecordDialogVariants = cva('', {
  defaultVariants: { part: 'heading' },
  variants: {
    part: {
      division: 'grid gap-2 rounded-lg border p-3 text-sm',
      divisionLine: 'flex items-center justify-between gap-3',
      divisionLines: 'grid gap-1',
      divisionValues: 'flex items-center gap-1',
      file: 'flex items-center justify-between gap-2 text-sm',
      fileList: 'grid gap-1',
      files: 'grid gap-1',
      heading: 'flex flex-1 items-start gap-3',
      hint: 'text-muted-foreground text-xs',
      issue: 'block text-destructive-foreground text-xs',
      optionTitle: 'font-medium',
      stack: 'grid grid-cols-[minmax(0,1fr)] gap-4',
    },
  },
})
