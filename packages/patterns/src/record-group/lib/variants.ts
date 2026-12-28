import { cn } from '@tc96/utils'
import { cva } from 'class-variance-authority'
import type { RecordGroupActionsAlign, RecordGroupVariant } from '../core'

export const recordGroupClassName = (
  variant: RecordGroupVariant,
  className?: string,
) =>
  cn(
    'group/record-group flex flex-col',
    variant === 'inset' && 'gap-1',
    className,
  )

export const recordGroupActionsOnHoverClassName =
  'pointer-fine:opacity-0 group-focus-within/record-group:opacity-100 group-hover/record-group:opacity-100 has-data-popup-open:opacity-100'

export const recordGroupShellClassName = 'p-4'

const recordGroupHeaderVariants = cva('flex min-h-7 items-center gap-2', {
  defaultVariants: { actionsAlign: 'between' },
  variants: {
    actionsAlign: { between: 'justify-between', start: 'justify-start' },
  },
})

export const recordGroupHeaderClassName = (
  variant: RecordGroupVariant,
  actionsAlign: RecordGroupActionsAlign,
) =>
  cn(recordGroupHeaderVariants({ actionsAlign }), variant === 'inset' && 'px-1')

const recordGroupTitleVariantConfig = {
  defaultVariants: { variant: 'plain' },
  variants: { variant: { card: '', inset: 'px-1', plain: '' } },
} as const

export const recordGroupTitleVariants = cva(
  'flex min-w-0 items-center gap-1 py-1',
  recordGroupTitleVariantConfig,
)

export const recordGroupTriggerVariants = cva(
  'group/trigger flex min-w-0 items-center gap-1 rounded-md py-1 outline-none focus-visible:ring-2 focus-visible:ring-ring',
  recordGroupTitleVariantConfig,
)

export const recordGroupRowHeightClassName =
  'min-h-[var(--record-group-row-height,calc(var(--spacing)*8))]'

export const recordGroupRowPaddingClassName =
  'px-[var(--record-group-row-padding,0px)]'

export const recordGroupRowGapClassName =
  'gap-[var(--record-group-row-gap,0px)]'

export const recordGroupItemOffsetClassName =
  '-mx-[var(--record-group-hover-offset,0px)] w-[calc(100%+var(--record-group-hover-offset,0px)*2)] px-[calc(var(--record-group-row-padding,0px)+var(--record-group-hover-offset,0px))]'

const recordGroupRoomyRows =
  '[--record-group-row-height:calc(var(--spacing)*8)]'

const recordGroupHoverOffset =
  '[--record-group-hover-offset:calc(var(--spacing)*2)]'

const recordGroupCardRows = cn(recordGroupRoomyRows, recordGroupHoverOffset)

const recordGroupPlainRows = cn(
  '[--record-group-row-height:calc(var(--spacing)*8)]',
  recordGroupHoverOffset,
)

export const recordGroupSubgroupPanelClassName =
  '-mx-[var(--record-group-hover-offset,0px)] px-[var(--record-group-hover-offset,0px)]'

export const recordGroupPanelClassName = (variant: RecordGroupVariant) =>
  cn('overflow-x-visible overflow-y-clip', variant !== 'inset' && '-mx-2 px-2')

export const recordGroupContentVariants = cva(
  `flex flex-col [--record-group-row-gap:calc(var(--spacing)*1)] ${recordGroupRowGapClassName} has-[[data-slot=record-group-metrics]]:p-0`,
  {
    defaultVariants: { empty: false, variant: 'plain' },
    variants: {
      empty: {
        false: 'py-1',
        true: '',
      },
      variant: {
        card: recordGroupCardRows,
        inset: recordGroupCardRows,
        plain: recordGroupPlainRows,
      },
    },
  },
)

export const recordGroupRowVariants = cva(
  `${recordGroupRowHeightClassName} ${recordGroupRowPaddingClassName} items-start gap-2`,
  {
    defaultVariants: { align: 'start' },
    variants: {
      align: {
        between: 'grid grid-cols-[minmax(4rem,1fr)_minmax(0,max-content)]',
        start: 'flex',
      },
    },
  },
)

export const recordGroupRowLabelVariants = cva(
  `${recordGroupRowHeightClassName} flex items-center gap-2 text-muted-foreground text-sm`,
  {
    compoundVariants: [
      { align: 'start', class: 'w-28', width: 'default' },
      { align: 'start', class: 'w-38', width: 'wide' },
    ],
    defaultVariants: { align: 'start', width: 'default' },
    variants: {
      align: {
        between: 'min-w-0 max-w-36',
        start: 'shrink-0',
      },
      width: { default: '', wide: '' },
    },
  },
)

export const recordGroupRowValueVariants = cva(
  `${recordGroupRowHeightClassName} flex min-w-0 items-center py-[calc((var(--record-group-row-height,calc(var(--spacing)*8))-1.625rem)/2)] text-sm`,
  {
    defaultVariants: { align: 'start', emptyTone: 'default', leading: false },
    variants: {
      align: {
        between: 'justify-end text-end',
        start: 'flex-1',
      },
      emptyTone: {
        default: '',
        muted:
          '[&_[data-variant][data-empty=true]:not(:hover,:focus-visible,[data-popup-open])]:text-muted-foreground',
      },
      leading: {
        false: '',
        true: '[&_[data-slot=property-icon]]:hidden',
      },
    },
  },
)

export const recordGroupMetricShellClassName =
  'h-full gap-2 border-0 bg-muted p-3 shadow-none'
