'use client'

import { Autocomplete as AutocompletePrimitive } from '@base-ui/react/autocomplete'
import { CaretUpDownIcon, XIcon } from '@phosphor-icons/react'
import type React from 'react'
import { cn } from '@tc96/utils'
import { Input } from '@tc96/primitives/input'
import { ScrollArea } from '@tc96/primitives/scroll-area'

/**
 * A text input that suggests options while the user types and keeps whatever the user wrote.
 * For when free text is a valid answer; when the value must be one of the options, use a `Combobox`.
 */
export const Autocomplete: typeof AutocompletePrimitive.Root =
  AutocompletePrimitive.Root

/** The text input, in the bordered `Input` box; `className` goes to the box and every other prop to the native `input`. */
export function AutocompleteInput({
  className,
  showTrigger = false,
  showClear = false,
  startAddon,
  size,
  triggerProps,
  clearProps,
  ...props
}: Omit<AutocompletePrimitive.Input.Props, 'size'> & {
  /** Renders an `AutocompleteTrigger` with a chevron that opens the popup. */
  showTrigger?: boolean
  /** Renders an `AutocompleteClear` while the input has text, hiding the trigger meanwhile. */
  showClear?: boolean
  /** A decorative icon at the start of the input, hidden from assistive technology. */
  startAddon?: React.ReactNode
  /** Height and padding; a number sets the native `size` attribute instead. */
  size?: 'sm' | 'default' | 'lg' | number
  /** Ref to the native `input` element. */
  ref?: React.Ref<HTMLInputElement>
  /** Props of the trigger it renders, such as its `aria-label`. */
  triggerProps?: AutocompletePrimitive.Trigger.Props
  /** Props of the clear button it renders, such as its `aria-label`. */
  clearProps?: AutocompletePrimitive.Clear.Props
}): React.ReactElement {
  const sizeValue = (size ?? 'default') as 'sm' | 'default' | 'lg' | number

  return (
    <AutocompletePrimitive.InputGroup
      className="relative not-has-[>*.w-full]:w-fit w-full text-foreground has-disabled:opacity-64"
      data-slot="autocomplete-input-group"
    >
      {startAddon && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 start-px z-10 flex items-center ps-[calc(--spacing(3)-1px)] opacity-80 has-[+[data-size=sm]]:ps-[calc(--spacing(2.5)-1px)] [&_svg:not([class*='size-'])]:size-4.5 sm:[&_svg:not([class*='size-'])]:size-4 [&_svg]:-mx-0.5"
          data-slot="autocomplete-start-addon"
        >
          {startAddon}
        </div>
      )}
      <AutocompletePrimitive.Input
        className={cn(
          startAddon &&
            'data-[size=sm]:*:data-[slot=autocomplete-input]:ps-[calc(--spacing(7.5)-1px)] *:data-[slot=autocomplete-input]:ps-[calc(--spacing(8.5)-1px)] sm:data-[size=sm]:*:data-[slot=autocomplete-input]:ps-[calc(--spacing(7)-1px)] sm:*:data-[slot=autocomplete-input]:ps-[calc(--spacing(8)-1px)]',
          sizeValue === 'sm'
            ? 'has-[+[data-slot=autocomplete-trigger],+[data-slot=autocomplete-clear]]:*:data-[slot=autocomplete-input]:pe-6.5'
            : 'has-[+[data-slot=autocomplete-trigger],+[data-slot=autocomplete-clear]]:*:data-[slot=autocomplete-input]:pe-7',
          className,
        )}
        data-slot="autocomplete-input"
        render={<Input nativeInput size={sizeValue} />}
        {...props}
      />
      {showTrigger && (
        <AutocompleteTrigger
          className={cn(
            "absolute top-1/2 inline-flex size-8 shrink-0 -translate-y-1/2 cursor-pointer items-center justify-center rounded-md border border-transparent opacity-80 outline-none transition-colors pointer-coarse:after:absolute pointer-coarse:after:min-h-11 pointer-coarse:after:min-w-11 hover:opacity-100 has-[+[data-slot=autocomplete-clear]]:hidden sm:size-7 [&_svg:not([class*='size-'])]:size-4.5 sm:[&_svg:not([class*='size-'])]:size-4 [&_svg]:pointer-events-none [&_svg]:shrink-0",
            sizeValue === 'sm' ? 'end-0' : 'end-0.5',
          )}
          {...triggerProps}
        >
          <AutocompletePrimitive.Icon
            aria-hidden="true"
            data-slot="autocomplete-icon"
          >
            <CaretUpDownIcon aria-hidden="true" />
          </AutocompletePrimitive.Icon>
        </AutocompleteTrigger>
      )}
      {showClear && (
        <AutocompleteClear
          className={cn(
            "absolute top-1/2 inline-flex size-8 shrink-0 -translate-y-1/2 cursor-pointer items-center justify-center rounded-md border border-transparent opacity-80 outline-none transition-colors pointer-coarse:after:absolute pointer-coarse:after:min-h-11 pointer-coarse:after:min-w-11 hover:opacity-100 has-[+[data-slot=autocomplete-clear]]:hidden sm:size-7 [&_svg:not([class*='size-'])]:size-4.5 sm:[&_svg:not([class*='size-'])]:size-4 [&_svg]:pointer-events-none [&_svg]:shrink-0",
            sizeValue === 'sm' ? 'end-0' : 'end-0.5',
          )}
          {...clearProps}
        >
          <XIcon aria-hidden="true" />
        </AutocompleteClear>
      )}
    </AutocompletePrimitive.InputGroup>
  )
}

/** The list of suggestions, in a portal positioned against the input. */
export function AutocompletePopup({
  className,
  children,
  side = 'bottom',
  sideOffset = 4,
  alignOffset,
  align = 'start',
  anchor,
  portalProps,
  ...props
}: AutocompletePrimitive.Popup.Props & {
  /** How the popup aligns with the input, `start` by default. */
  align?: AutocompletePrimitive.Positioner.Props['align']
  /** Gap in pixels between the input and the popup, 4 by default. */
  sideOffset?: AutocompletePrimitive.Positioner.Props['sideOffset']
  /** Moves the popup along the input, in pixels. */
  alignOffset?: AutocompletePrimitive.Positioner.Props['alignOffset']
  /** Side of the input the popup opens on, `bottom` by default. */
  side?: AutocompletePrimitive.Positioner.Props['side']
  /** Element the popup is positioned against. */
  anchor?: AutocompletePrimitive.Positioner.Props['anchor']
  /** Props of the portal it renders, such as `container` or `keepMounted`. */
  portalProps?: AutocompletePrimitive.Portal.Props
}): React.ReactElement {
  return (
    <AutocompletePrimitive.Portal {...portalProps}>
      <AutocompletePrimitive.Positioner
        align={align}
        alignOffset={alignOffset}
        anchor={anchor}
        className="z-overlay select-none"
        data-slot="autocomplete-positioner"
        side={side}
        sideOffset={sideOffset}
      >
        <span
          className={cn(
            'relative flex max-h-full min-w-(--anchor-width) max-w-(--available-width) origin-(--transform-origin) rounded-lg border bg-popover not-dark:bg-clip-padding shadow-(shadow:--popover-shadow) transition-[scale,opacity] duration-normal ease-out data-ending-style:ease-in before:pointer-events-none before:absolute before:inset-0 before:rounded-[calc(var(--radius-lg)-1px)] before:shadow-[0_1px_--theme(--color-black/4%)] dark:before:shadow-[0_-1px_--theme(--color-white/6%)]',
            className,
          )}
        >
          <AutocompletePrimitive.Popup
            className="flex max-h-[min(var(--available-height),23rem)] flex-1 flex-col text-foreground"
            data-slot="autocomplete-popup"
            {...props}
          >
            {children}
          </AutocompletePrimitive.Popup>
        </span>
      </AutocompletePrimitive.Positioner>
    </AutocompletePrimitive.Portal>
  )
}

/** One suggestion. Highlighted while the keyboard or pointer is on it; picking it fills the input with its value. */
export function AutocompleteItem({
  className,
  children,
  ...props
}: AutocompletePrimitive.Item.Props): React.ReactElement {
  return (
    <AutocompletePrimitive.Item
      className={cn(
        'flex min-h-8 cursor-default select-none items-center rounded-sm px-2 py-1 text-base outline-none data-disabled:pointer-events-none data-highlighted:bg-accent data-highlighted:text-accent-foreground data-disabled:opacity-64 sm:min-h-7 sm:text-sm',
        className,
      )}
      data-slot="autocomplete-item"
      {...props}
    >
      {children}
    </AutocompletePrimitive.Item>
  )
}

/** A thin line between groups of suggestions; hidden when it is the last child. */
export function AutocompleteSeparator({
  className,
  ...props
}: AutocompletePrimitive.Separator.Props): React.ReactElement {
  return (
    <AutocompletePrimitive.Separator
      className={cn('mx-2 my-1 h-px bg-border last:hidden', className)}
      data-slot="autocomplete-separator"
      {...props}
    />
  )
}

/** Wraps related suggestions; pair it with an `AutocompleteGroupLabel`. */
export function AutocompleteGroup({
  className,
  ...props
}: AutocompletePrimitive.Group.Props): React.ReactElement {
  return (
    <AutocompletePrimitive.Group
      className={cn('[[role=group]+&]:mt-1.5', className)}
      data-slot="autocomplete-group"
      {...props}
    />
  )
}

/** The small muted heading of an `AutocompleteGroup`. */
export function AutocompleteGroupLabel({
  className,
  ...props
}: AutocompletePrimitive.GroupLabel.Props): React.ReactElement {
  return (
    <AutocompletePrimitive.GroupLabel
      className={cn(
        'px-2 py-1.5 font-medium text-muted-foreground text-xs',
        className,
      )}
      data-slot="autocomplete-group-label"
      {...props}
    />
  )
}

/** The message shown when no suggestion matches; it renders nothing while it has no content. */
export function AutocompleteEmpty({
  className,
  ...props
}: AutocompletePrimitive.Empty.Props): React.ReactElement {
  return (
    <AutocompletePrimitive.Empty
      className={cn(
        'not-empty:p-2 text-center text-base text-muted-foreground sm:text-sm',
        className,
      )}
      data-slot="autocomplete-empty"
      {...props}
    />
  )
}

/** Groups the items of one row when the list is a grid, so arrow keys move across it. */
export function AutocompleteRow({
  className,
  ...props
}: AutocompletePrimitive.Row.Props): React.ReactElement {
  return (
    <AutocompletePrimitive.Row
      className={className}
      data-slot="autocomplete-row"
      {...props}
    />
  )
}

export const AutocompleteValue: typeof AutocompletePrimitive.Value =
  AutocompletePrimitive.Value

/** The scrollable container of the suggestions, with a fade at the edges that overflow. */
export function AutocompleteList({
  className,
  ...props
}: AutocompletePrimitive.List.Props): React.ReactElement {
  return (
    <ScrollArea overscrollContain scrollbarGutter scrollFade>
      <AutocompletePrimitive.List
        className={cn(
          'not-empty:scroll-py-1 not-empty:p-1 in-data-has-overflow-y:pe-3',
          className,
        )}
        data-slot="autocomplete-list"
        {...props}
      />
    </ScrollArea>
  )
}

/** A button that empties the input; `AutocompleteInput` renders it with `showClear`. */
export function AutocompleteClear({
  className,
  ...props
}: AutocompletePrimitive.Clear.Props): React.ReactElement {
  return (
    <AutocompletePrimitive.Clear
      className={cn(
        "absolute end-0.5 top-1/2 inline-flex size-8 shrink-0 -translate-y-1/2 cursor-pointer items-center justify-center rounded-md border border-transparent opacity-80 outline-none transition-[color,background-color,box-shadow,opacity] pointer-coarse:after:absolute pointer-coarse:after:min-h-11 pointer-coarse:after:min-w-11 hover:opacity-100 sm:size-7 [&_svg:not([class*='size-'])]:size-4.5 sm:[&_svg:not([class*='size-'])]:size-4 [&_svg]:pointer-events-none [&_svg]:shrink-0",
        className,
      )}
      data-slot="autocomplete-clear"
      {...props}
    >
      <XIcon aria-hidden="true" />
    </AutocompletePrimitive.Clear>
  )
}

/** A live-region line for the popup, such as a result count; it renders nothing while it has no content. */
export function AutocompleteStatus({
  className,
  ...props
}: AutocompletePrimitive.Status.Props): React.ReactElement {
  return (
    <AutocompletePrimitive.Status
      className={cn(
        'px-3 py-2 font-medium text-muted-foreground text-xs empty:m-0 empty:p-0',
        className,
      )}
      data-slot="autocomplete-status"
      {...props}
    />
  )
}

export const AutocompleteCollection: typeof AutocompletePrimitive.Collection =
  AutocompletePrimitive.Collection

/** A button that opens the popup; `AutocompleteInput` renders it with `showTrigger`. */
export function AutocompleteTrigger({
  className,
  children,
  ...props
}: AutocompletePrimitive.Trigger.Props): React.ReactElement {
  return (
    <AutocompletePrimitive.Trigger
      className={className}
      data-slot="autocomplete-trigger"
      {...props}
    >
      {children}
    </AutocompletePrimitive.Trigger>
  )
}

export const useAutocompleteFilter: typeof AutocompletePrimitive.useFilter =
  AutocompletePrimitive.useFilter

export { AutocompletePrimitive }
