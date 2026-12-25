import { cva } from 'class-variance-authority'

export const flowStepLibraryClassName =
  'flex h-full min-h-0 w-80 shrink-0 flex-col border-e bg-background data-[collapsed]:w-17 data-[collapsed]:items-center'

export const flowStepLibraryHeaderClassName = 'w-full min-w-0 p-3'

export const flowStepLibraryGroupsClassName =
  'flex flex-col gap-4 px-3 pt-1 pb-3'

export const flowStepLibraryFooterClassName =
  'flex w-full flex-col gap-3 border-t p-3'

export const flowStepGroupClassName = 'm-0 min-w-0 border-0 p-0'

export const flowStepGroupLabelClassName =
  'pb-2 font-medium text-muted-foreground text-xs'

export const flowStepLibraryItemsVariants = cva('', {
  defaultVariants: { layout: 'grid' },
  variants: {
    layout: {
      collapsed: 'flex flex-col items-center gap-0.5',
      grid: 'grid grid-cols-2 gap-2',
      list: 'flex flex-col gap-1.5',
    },
  },
})

export const flowStepLibraryItemVariants = cva(
  'group/item flex min-w-0 cursor-grab rounded-xl text-start outline-none transition-[translate] duration-normal focus-visible:ring-2 focus-visible:ring-ring active:cursor-grabbing disabled:pointer-events-none disabled:opacity-64',
  {
    defaultVariants: { collapsed: false },
    variants: {
      collapsed: {
        false: 'hover:-translate-y-0.5 active:translate-y-0',
        true: 'justify-center p-2 hover:bg-accent',
      },
    },
  },
)

export const flowStepLibraryItemCardVariants = cva(
  'transition-[border-color] group-hover/item:border-ring',
  {
    defaultVariants: { layout: 'grid' },
    variants: {
      layout: {
        grid: 'h-full items-start gap-2 p-2.5',
        list: 'flex-row items-center gap-3 p-2',
      },
    },
  },
)

export const flowStepLibraryItemGripClassName =
  'size-4 shrink-0 text-muted-foreground group-hover/item:text-foreground'

export const flowStepLibraryItemDescriptionClassName =
  'truncate text-muted-foreground text-xs'

export const flowStepPickerClassName =
  'w-88 max-w-(--available-width) rounded-xl [&_[data-slot=popover-viewport]]:flex [&_[data-slot=popover-viewport]]:max-h-[min(var(--available-height),26rem)] [&_[data-slot=popover-viewport]]:flex-col [&_[data-slot=popover-viewport]]:p-0'

export const flowStepPickerPlaceClassName =
  'border-b px-4 pb-2 text-muted-foreground text-xs'
