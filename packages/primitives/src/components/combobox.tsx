'use client'

import { Combobox as ComboboxPrimitive } from '@base-ui/react/combobox'
import { CaretUpDownIcon, XIcon } from '@phosphor-icons/react'
import * as React from 'react'
import { cn } from '@tc96/utils'
import { usePrimitiveTexts } from '@tc96/primitives/lib/locale'
import { Input } from '@tc96/primitives/input'
import { ScrollArea } from '@tc96/primitives/scroll-area'

/** Shares whether the combobox is `multiple` and the chips element, so `ComboboxPopup` anchors to the chips when there are any. */
export const ComboboxContext: React.Context<{
  chipsRef: React.RefObject<Element | null> | null
  multiple: boolean
}> = React.createContext<{
  chipsRef: React.RefObject<Element | null> | null
  multiple: boolean
}>({
  chipsRef: null,
  multiple: false,
})

/**
 * The root of a combobox: a text input that filters a list of options and selects one or many.
 * Renders no element of its own; compose it with `ComboboxInput` (or `ComboboxChips` for several values) and `ComboboxPopup`.
 * With `items`, `ComboboxList` takes a render function and Base UI filters the items as the user types.
 */
export function Combobox<
  Value,
  Multiple extends boolean | undefined = false,
  Item = Value,
>(
  props: ComboboxPrimitive.Root.Props<Value, Multiple, Item>,
): React.ReactElement {
  const chipsRef = React.useRef<Element | null>(null)
  return (
    <ComboboxContext.Provider value={{ chipsRef, multiple: !!props.multiple }}>
      <ComboboxPrimitive.Root {...props} />
    </ComboboxContext.Provider>
  )
}

/** The text input inside `ComboboxChips`, after the chips. Give it an `aria-label` or a `Field` label. */
export function ComboboxChipsInput({
  className,
  size,
  ...props
}: Omit<ComboboxPrimitive.Input.Props, 'size'> & {
  /** Height step: `sm`, `default` or `lg`; a number is the native `size` attribute. */
  size?: 'sm' | 'default' | 'lg' | number
  /** Ref to the native `input` element. */
  ref?: React.Ref<HTMLInputElement>
}): React.ReactElement {
  const sizeValue = (size ?? 'default') as 'sm' | 'default' | 'lg' | number

  return (
    <ComboboxPrimitive.Input
      className={cn(
        'min-w-12 flex-1 text-base text-foreground outline-none sm:text-sm [[data-slot=combobox-chip]+&]:ps-0.5',
        sizeValue === 'sm' ? 'ps-1.5' : 'ps-2',
        className,
      )}
      data-size={typeof sizeValue === 'string' ? sizeValue : undefined}
      data-slot="combobox-chips-input"
      size={typeof sizeValue === 'number' ? sizeValue : undefined}
      {...props}
    />
  )
}

/**
 * The single-value input: an input group with an optional leading icon and, at the end, a trigger that opens the list or a clear button.
 * Once a value is selected and `showClear` is on, the clear button replaces the trigger.
 * Without a `Field` label, give it an `aria-label`.
 */
export function ComboboxInput({
  className,
  showTrigger = true,
  showClear = false,
  startAddon,
  size,
  triggerProps,
  clearProps,
  ...props
}: Omit<ComboboxPrimitive.Input.Props, 'size'> & {
  /** Shows the button that opens the list. Defaults to `true`. */
  showTrigger?: boolean
  /** Shows a clear button once a value is selected. Defaults to `false`. */
  showClear?: boolean
  /** Decorative node before the text, such as a search icon; hidden from assistive technology. */
  startAddon?: React.ReactNode
  /** Height step: `sm`, `default` or `lg`; a number is the native `size` attribute. */
  size?: 'sm' | 'default' | 'lg' | number
  /** Ref to the native `input` element. */
  ref?: React.Ref<HTMLInputElement>
  /** Props of the trigger button. */
  triggerProps?: ComboboxPrimitive.Trigger.Props
  /** Props of the clear button. */
  clearProps?: ComboboxPrimitive.Clear.Props
}): React.ReactElement {
  const texts = usePrimitiveTexts()
  const sizeValue = (size ?? 'default') as 'sm' | 'default' | 'lg' | number

  return (
    <ComboboxPrimitive.InputGroup
      className="relative not-has-[>*.w-full]:w-fit w-full text-foreground has-disabled:opacity-64"
      data-slot="combobox-input-group"
    >
      {startAddon && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 start-px z-10 flex items-center ps-[calc(--spacing(3)-1px)] opacity-80 has-[+[data-size=sm]]:ps-[calc(--spacing(2.5)-1px)] [&_svg:not([class*='size-'])]:size-4.5 sm:[&_svg:not([class*='size-'])]:size-4 [&_svg]:-mx-0.5"
          data-slot="combobox-start-addon"
        >
          {startAddon}
        </div>
      )}
      <ComboboxPrimitive.Input
        className={cn(
          startAddon &&
            'data-[size=sm]:*:data-[slot=combobox-input]:ps-[calc(--spacing(7.5)-1px)] *:data-[slot=combobox-input]:ps-[calc(--spacing(8.5)-1px)] sm:data-[size=sm]:*:data-[slot=combobox-input]:ps-[calc(--spacing(7)-1px)] sm:*:data-[slot=combobox-input]:ps-[calc(--spacing(8)-1px)]',
          sizeValue === 'sm'
            ? 'has-[+[data-slot=combobox-trigger],+[data-slot=combobox-clear]]:*:data-[slot=combobox-input]:pe-6.5'
            : 'has-[+[data-slot=combobox-trigger],+[data-slot=combobox-clear]]:*:data-[slot=combobox-input]:pe-7',
          className,
        )}
        data-slot="combobox-input"
        render={
          <Input
            className="has-disabled:opacity-100"
            nativeInput
            size={sizeValue}
          />
        }
        {...props}
      />
      {showTrigger && (
        <ComboboxTrigger
          aria-label={texts.showOptions}
          className={cn(
            "absolute top-1/2 inline-flex size-8 shrink-0 -translate-y-1/2 cursor-pointer items-center justify-center rounded-md border border-transparent opacity-80 outline-none transition-opacity pointer-coarse:after:absolute pointer-coarse:after:min-h-11 pointer-coarse:after:min-w-11 hover:opacity-100 has-[+[data-slot=combobox-clear]]:hidden sm:size-7 [&_svg:not([class*='size-'])]:size-4.5 sm:[&_svg:not([class*='size-'])]:size-4 [&_svg]:pointer-events-none [&_svg]:shrink-0",
            sizeValue === 'sm' ? 'end-0' : 'end-0.5',
          )}
          {...triggerProps}
        >
          <ComboboxPrimitive.Icon aria-hidden="true" data-slot="combobox-icon">
            <CaretUpDownIcon aria-hidden="true" />
          </ComboboxPrimitive.Icon>
        </ComboboxTrigger>
      )}
      {showClear && (
        <ComboboxClear
          aria-label={texts.clearSelection}
          className={cn(
            "absolute top-1/2 inline-flex size-8 shrink-0 -translate-y-1/2 cursor-pointer items-center justify-center rounded-md border border-transparent opacity-80 outline-none transition-opacity pointer-coarse:after:absolute pointer-coarse:after:min-h-11 pointer-coarse:after:min-w-11 hover:opacity-100 has-[+[data-slot=combobox-clear]]:hidden sm:size-7 [&_svg:not([class*='size-'])]:size-4.5 sm:[&_svg:not([class*='size-'])]:size-4 [&_svg]:pointer-events-none [&_svg]:shrink-0",
            sizeValue === 'sm' ? 'end-0' : 'end-0.5',
          )}
          {...clearProps}
        >
          <XIcon aria-hidden="true" />
        </ComboboxClear>
      )}
    </ComboboxPrimitive.InputGroup>
  )
}

/** A button that opens the list, for a trigger outside the input. Style it through `render`, for example with a `SelectButton` or a `Button`. */
export function ComboboxTrigger({
  className,
  children,
  ...props
}: ComboboxPrimitive.Trigger.Props): React.ReactElement {
  return (
    <ComboboxPrimitive.Trigger
      className={className}
      data-slot="combobox-trigger"
      {...props}
    >
      {children}
    </ComboboxPrimitive.Trigger>
  )
}

/**
 * The floating panel: a portal, a positioner and a bordered surface holding the list.
 * It is at least as wide as its anchor, which is the chips element when there is one. `className` lands on the surface.
 */
export function ComboboxPopup({
  className,
  children,
  side = 'bottom',
  sideOffset = 4,
  alignOffset,
  align = 'start',
  anchor: anchorProp,
  portalProps,
  ...props
}: ComboboxPrimitive.Popup.Props & {
  /** Alignment against the anchor. Defaults to `"start"`. */
  align?: ComboboxPrimitive.Positioner.Props['align']
  /** Gap between anchor and popup, in pixels. Defaults to `4`. */
  sideOffset?: ComboboxPrimitive.Positioner.Props['sideOffset']
  /** Offset along the alignment axis, in pixels. */
  alignOffset?: ComboboxPrimitive.Positioner.Props['alignOffset']
  /** Side of the anchor the popup opens on. Defaults to `"bottom"`. */
  side?: ComboboxPrimitive.Positioner.Props['side']
  /** Element the popup is positioned against. Defaults to the chips element, then the input. */
  anchor?: ComboboxPrimitive.Positioner.Props['anchor']
  /** Props of the portal the popup renders into. */
  portalProps?: ComboboxPrimitive.Portal.Props
}): React.ReactElement {
  const { chipsRef } = React.useContext(ComboboxContext)
  const anchor = anchorProp ?? chipsRef

  return (
    <ComboboxPrimitive.Portal {...portalProps}>
      <ComboboxPrimitive.Positioner
        align={align}
        alignOffset={alignOffset}
        anchor={anchor}
        className="z-overlay select-none"
        data-slot="combobox-positioner"
        side={side}
        sideOffset={sideOffset}
      >
        <span
          className={cn(
            'relative flex max-h-full min-w-(--anchor-width) max-w-(--available-width) origin-(--transform-origin) rounded-lg border bg-popover not-dark:bg-clip-padding shadow-(shadow:--popover-shadow) transition-[scale,opacity] duration-normal ease-out data-ending-style:ease-in before:pointer-events-none before:absolute before:inset-0 before:rounded-[calc(var(--radius-lg)-1px)] before:shadow-[0_1px_--theme(--color-black/4%)] dark:before:shadow-[0_-1px_--theme(--color-white/6%)]',
            className,
          )}
        >
          <ComboboxPrimitive.Popup
            className="flex max-h-[min(var(--available-height),23rem)] flex-1 flex-col text-foreground"
            data-slot="combobox-popup"
            {...props}
          >
            {children}
          </ComboboxPrimitive.Popup>
        </span>
      </ComboboxPrimitive.Positioner>
    </ComboboxPrimitive.Portal>
  )
}

/** One option. A check mark shows at the end while it is selected. */
export function ComboboxItem({
  className,
  children,
  ...props
}: ComboboxPrimitive.Item.Props): React.ReactElement {
  return (
    <ComboboxPrimitive.Item
      className={cn(
        "grid min-h-8 in-data-[side=none]:min-w-[calc(var(--anchor-width)+1.25rem)] cursor-default grid-cols-[minmax(0,1fr)_.75rem] items-center gap-4 rounded-sm py-1 ps-2 pe-2.5 text-base outline-none data-disabled:pointer-events-none data-highlighted:bg-accent data-highlighted:text-accent-foreground data-disabled:opacity-64 sm:min-h-7 sm:text-sm [&_svg:not([class*='size-'])]:size-4.5 sm:[&_svg:not([class*='size-'])]:size-4 [&_svg]:pointer-events-none [&_svg]:shrink-0",
        className,
      )}
      data-slot="combobox-item"
      {...props}
    >
      <div className="wrap-anywhere col-start-1 min-w-0">{children}</div>
      <ComboboxPrimitive.ItemIndicator className="col-start-2 -me-0.5">
        <svg
          aria-hidden="true"
          fill="none"
          height="24"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2"
          viewBox="0 0 24 24"
          width="24"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M5.252 12.7 10.2 18.63 18.748 5.37" />
        </svg>
      </ComboboxPrimitive.ItemIndicator>
    </ComboboxPrimitive.Item>
  )
}

/** A thin rule between groups; the last one hides itself. */
export function ComboboxSeparator({
  className,
  ...props
}: ComboboxPrimitive.Separator.Props): React.ReactElement {
  return (
    <ComboboxPrimitive.Separator
      className={cn('mx-2 my-1 h-px bg-border last:hidden', className)}
      data-slot="combobox-separator"
      {...props}
    />
  )
}

/** Groups items under a `ComboboxGroupLabel`; takes the group's `items` when the list is data-driven. */
export function ComboboxGroup({
  className,
  ...props
}: ComboboxPrimitive.Group.Props): React.ReactElement {
  return (
    <ComboboxPrimitive.Group
      className={cn('[[role=group]+&]:mt-1.5', className)}
      data-slot="combobox-group"
      {...props}
    />
  )
}

/** The heading of a `ComboboxGroup`, which names the group for assistive technology. */
export function ComboboxGroupLabel({
  className,
  ...props
}: ComboboxPrimitive.GroupLabel.Props): React.ReactElement {
  return (
    <ComboboxPrimitive.GroupLabel
      className={cn(
        'px-2 py-1.5 font-medium text-muted-foreground text-xs',
        className,
      )}
      data-slot="combobox-group-label"
      {...props}
    />
  )
}

/** The message shown, with `role="status"`, when the filter leaves no item; it takes no space otherwise. */
export function ComboboxEmpty({
  className,
  ...props
}: ComboboxPrimitive.Empty.Props): React.ReactElement {
  return (
    <ComboboxPrimitive.Empty
      className={cn(
        'not-empty:p-2 text-center text-base text-muted-foreground sm:text-sm',
        className,
      )}
      data-slot="combobox-empty"
      {...props}
    />
  )
}

/** A row of items in a grid layout, for two-dimensional keyboard navigation. */
export function ComboboxRow({
  className,
  ...props
}: ComboboxPrimitive.Row.Props): React.ReactElement {
  return (
    <ComboboxPrimitive.Row
      className={className}
      data-slot="combobox-row"
      {...props}
    />
  )
}

/** The selected value as text or as the result of a render function; shows the `placeholder` while empty. */
export const ComboboxValue: typeof ComboboxPrimitive.Value =
  ComboboxPrimitive.Value

/** The scrollable list of options. With `items` on the root, its child is a render function that receives each item. */
export function ComboboxList({
  className,
  ...props
}: ComboboxPrimitive.List.Props): React.ReactElement {
  return (
    <ScrollArea overscrollContain scrollbarGutter scrollFade>
      <ComboboxPrimitive.List
        className={cn(
          'not-empty:scroll-py-1 not-empty:px-1 not-empty:py-1 in-data-has-overflow-y:pe-3',
          className,
        )}
        data-slot="combobox-list"
        {...props}
      />
    </ScrollArea>
  )
}

/** A button that clears the selection and the typed text. */
export function ComboboxClear({
  className,
  ...props
}: ComboboxPrimitive.Clear.Props): React.ReactElement {
  return (
    <ComboboxPrimitive.Clear
      className={className}
      data-slot="combobox-clear"
      {...props}
    />
  )
}

/** A polite live region under the list, for a count or a loading message; it takes no space while empty. */
export function ComboboxStatus({
  className,
  ...props
}: ComboboxPrimitive.Status.Props): React.ReactElement {
  return (
    <ComboboxPrimitive.Status
      className={cn(
        'px-3 py-2 font-medium text-muted-foreground text-xs empty:m-0 empty:p-0',
        className,
      )}
      data-slot="combobox-status"
      {...props}
    />
  )
}

/** Renders the items of one group inside a `ComboboxGroup`, so the filter applies per group. */
export const ComboboxCollection: typeof ComboboxPrimitive.Collection =
  ComboboxPrimitive.Collection

/**
 * The field of a multiple combobox: a bordered box that wraps one `ComboboxChip` per value and a `ComboboxChipsInput`.
 * It is the popup's anchor and takes the focus ring while the input has focus.
 */
export function ComboboxChips({
  className,
  children,
  startAddon,
  ...props
}: ComboboxPrimitive.Chips.Props & {
  /** Decorative node before the chips, such as a search icon; hidden from assistive technology. */
  startAddon?: React.ReactNode
}): React.ReactElement {
  const { chipsRef } = React.useContext(ComboboxContext)

  return (
    <ComboboxPrimitive.Chips
      className={cn(
        'relative inline-flex min-h-9 w-full flex-wrap gap-1 rounded-lg border border-input bg-background not-dark:bg-clip-padding p-[calc(--spacing(1)-1px)] text-base shadow-(shadow:--input-shadow) outline-none ring-ring/24 transition-shadow *:min-h-7 before:pointer-events-none before:absolute before:inset-0 before:rounded-[calc(var(--radius-lg)-1px)] not-has-disabled:not-focus-within:not-aria-invalid:before:shadow-[0_1px_--theme(--color-black/4%)] focus-within:border-ring focus-within:ring-[3px] has-disabled:pointer-events-none has-data-[size=lg]:min-h-10 has-data-[size=sm]:min-h-8 has-aria-invalid:border-destructive/36 has-disabled:opacity-64 has-[:disabled,:focus-within,[aria-invalid]]:shadow-none focus-within:has-aria-invalid:border-destructive/64 focus-within:has-aria-invalid:ring-destructive/16 has-data-[size=lg]:*:min-h-8 has-data-[size=sm]:*:min-h-6 sm:min-h-8 sm:text-sm sm:has-data-[size=lg]:min-h-9 sm:has-data-[size=sm]:min-h-7 sm:*:min-h-6 sm:has-data-[size=lg]:*:min-h-7 sm:has-data-[size=sm]:*:min-h-5 dark:not-has-disabled:bg-input/32 dark:has-aria-invalid:ring-destructive/24 dark:not-has-disabled:not-focus-within:not-aria-invalid:before:shadow-[0_-1px_--theme(--color-white/6%)]',
        className,
      )}
      data-slot="combobox-chips"
      ref={chipsRef as React.Ref<HTMLDivElement> | null}
      {...props}
    >
      {startAddon && (
        <div
          aria-hidden="true"
          className="flex shrink-0 items-center ps-2 opacity-80 has-[~[data-size=sm]]:has-[+[data-slot=combobox-chip]]:pe-1.5 has-[~[data-size=sm]]:ps-1.5 has-[+[data-slot=combobox-chip]]:pe-2 [&_svg:not([class*='size-'])]:size-4.5 sm:[&_svg:not([class*='size-'])]:size-4 [&_svg]:pointer-events-none [&_svg]:-ms-0.5 [&_svg]:-me-1.5"
          data-slot="combobox-start-addon"
        >
          {startAddon}
        </div>
      )}
      {children}
    </ComboboxPrimitive.Chips>
  )
}

/** One selected value as a removable chip; the remove button follows its children. */
export function ComboboxChip({
  children,
  removeProps,
  ...props
}: ComboboxPrimitive.Chip.Props & {
  /** Props of the remove button. It is named "Remove" and the text of the chip, such as "Remove Apple"; set `aria-label` to change it, for example in another language. */
  removeProps?: ComboboxPrimitive.ChipRemove.Props
}): React.ReactElement {
  const id = React.useId()
  const labelId = `${id}-label`
  const removeId = removeProps?.id ?? `${id}-remove`

  return (
    <ComboboxPrimitive.Chip
      className="flex items-center rounded-[calc(var(--radius-md)-1px)] bg-accent ps-2 font-medium text-accent-foreground text-sm outline-none sm:text-xs/(--text-xs--line-height) [&_svg:not([class*='size-'])]:size-4 sm:[&_svg:not([class*='size-'])]:size-3.5"
      data-slot="combobox-chip"
      {...props}
    >
      <span className="contents" id={labelId}>
        {children}
      </span>
      <ComboboxChipRemove
        aria-labelledby={
          removeProps?.['aria-label'] ? undefined : `${removeId} ${labelId}`
        }
        {...removeProps}
        id={removeId}
      />
    </ComboboxPrimitive.Chip>
  )
}

/** The button that removes its chip. It is labelled `"Remove"` unless `aria-label` says otherwise. */
export function ComboboxChipRemove(
  props: ComboboxPrimitive.ChipRemove.Props,
): React.ReactElement {
  const texts = usePrimitiveTexts()
  return (
    <ComboboxPrimitive.ChipRemove
      aria-label={texts.remove}
      className="h-full shrink-0 cursor-pointer px-1.5 opacity-80 hover:opacity-100 [&_svg:not([class*='size-'])]:size-4 sm:[&_svg:not([class*='size-'])]:size-3.5"
      data-slot="combobox-chip-remove"
      {...props}
    >
      <XIcon aria-hidden="true" />
    </ComboboxPrimitive.ChipRemove>
  )
}

/** Base UI's `createItems`, re-exported. */
export const createComboboxItems: typeof ComboboxPrimitive.createItems =
  ComboboxPrimitive.createItems

/** Returns the filter functions Base UI uses, for a custom `filter` on the root. */
export const useComboboxFilter: typeof ComboboxPrimitive.useFilter =
  ComboboxPrimitive.useFilter

export { ComboboxPrimitive }
