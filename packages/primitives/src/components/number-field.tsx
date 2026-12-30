'use client'

import { NumberField as NumberFieldPrimitive } from '@base-ui/react/number-field'
import { MinusIcon, PlusIcon } from '@phosphor-icons/react'
import * as React from 'react'
import { cn } from '@tc96/utils'
import { usePrimitiveTexts } from '@tc96/primitives/lib/locale'
import { Label } from '@tc96/primitives/label'

export const NumberFieldContext: React.Context<{
  fieldId: string
} | null> = React.createContext<{
  fieldId: string
} | null>(null)

export interface NumberFieldProps extends NumberFieldPrimitive.Root.Props {
  /** Height of the input and the buttons: `sm` 30px, `default` 34px, `lg` 38px (smaller from the `sm` breakpoint). */
  size?: 'sm' | 'default' | 'lg'
}

/**
 * A numeric input with increment and decrement buttons, built from `NumberFieldGroup`, `NumberFieldDecrement`, `NumberFieldInput` and `NumberFieldIncrement`.
 * It provides its id to `NumberFieldScrubArea`, so the scrub label names the input.
 */
export function NumberField({
  id,
  className,
  size = 'default',
  ...props
}: NumberFieldProps): React.ReactElement {
  const generatedId = React.useId()
  const fieldId = id ?? generatedId

  return (
    <NumberFieldContext.Provider value={{ fieldId }}>
      <NumberFieldPrimitive.Root
        className={cn('flex w-full flex-col items-start gap-2', className)}
        data-size={size}
        data-slot="number-field"
        id={fieldId}
        {...props}
      />
    </NumberFieldContext.Provider>
  )
}

/** The bordered frame that holds the buttons and the input and shows the focus and invalid rings. */
export function NumberFieldGroup({
  className,
  ...props
}: NumberFieldPrimitive.Group.Props): React.ReactElement {
  return (
    <NumberFieldPrimitive.Group
      className={cn(
        "relative flex w-full justify-between rounded-lg border border-input bg-background not-dark:bg-clip-padding text-base text-foreground shadow-(shadow:--input-shadow) ring-ring/24 transition-shadow before:pointer-events-none before:absolute before:inset-0 before:rounded-[calc(var(--radius-lg)-1px)] not-data-disabled:not-focus-within:not-aria-invalid:before:shadow-[0_1px_--theme(--color-black/4%)] focus-within:border-ring focus-within:ring-[3px] has-aria-invalid:border-destructive/36 focus-within:has-aria-invalid:border-destructive/64 focus-within:has-aria-invalid:ring-destructive/16 data-disabled:pointer-events-none data-disabled:opacity-64 sm:text-sm dark:bg-input/32 dark:has-aria-invalid:ring-destructive/24 dark:not-data-disabled:not-focus-within:not-aria-invalid:before:shadow-[0_-1px_--theme(--color-white/6%)] [&_svg:not([class*='size-'])]:size-4.5 sm:[&_svg:not([class*='size-'])]:size-4 [&_svg]:pointer-events-none [&_svg]:shrink-0 [[data-disabled],:focus-within,[aria-invalid]]:shadow-none",
        className,
      )}
      data-slot="number-field-group"
      {...props}
    />
  )
}

/** The button that lowers the value by one step. Its icon is decorative; give it `aria-label` when the context does not name it. */
export function NumberFieldDecrement({
  className,
  ...props
}: NumberFieldPrimitive.Decrement.Props): React.ReactElement {
  const texts = usePrimitiveTexts()
  return (
    <NumberFieldPrimitive.Decrement
      aria-label={texts.decrease}
      className={cn(
        'relative flex shrink-0 cursor-pointer items-center justify-center rounded-s-[calc(var(--radius-lg)-1px)] in-data-[size=sm]:px-[calc(--spacing(2.5)-1px)] px-[calc(--spacing(3)-1px)] transition-colors pointer-coarse:after:absolute pointer-coarse:after:size-full pointer-coarse:after:min-h-11 pointer-coarse:after:min-w-11 hover:bg-accent',
        className,
      )}
      data-slot="number-field-decrement"
      {...props}
    >
      <MinusIcon aria-hidden="true" />
    </NumberFieldPrimitive.Decrement>
  )
}

/** The button that raises the value by one step. Its icon is decorative; give it `aria-label` when the context does not name it. */
export function NumberFieldIncrement({
  className,
  ...props
}: NumberFieldPrimitive.Increment.Props): React.ReactElement {
  const texts = usePrimitiveTexts()
  return (
    <NumberFieldPrimitive.Increment
      aria-label={texts.increase}
      className={cn(
        'relative flex shrink-0 cursor-pointer items-center justify-center rounded-e-[calc(var(--radius-lg)-1px)] in-data-[size=sm]:px-[calc(--spacing(2.5)-1px)] px-[calc(--spacing(3)-1px)] transition-colors pointer-coarse:after:absolute pointer-coarse:after:size-full pointer-coarse:after:min-h-11 pointer-coarse:after:min-w-11 hover:bg-accent',
        className,
      )}
      data-slot="number-field-increment"
      {...props}
    >
      <PlusIcon aria-hidden="true" />
    </NumberFieldPrimitive.Increment>
  )
}

/** The centered text input that holds the formatted value. */
export function NumberFieldInput({
  className,
  ...props
}: NumberFieldPrimitive.Input.Props): React.ReactElement {
  const texts = usePrimitiveTexts()
  return (
    <NumberFieldPrimitive.Input
      aria-roledescription={texts.numberField}
      className={cn(
        'h-8.5 in-data-[size=lg]:h-9.5 in-data-[size=sm]:h-7.5 w-full min-w-0 grow bg-transparent in-data-[size=sm]:px-[calc(--spacing(2.5)-1px)] px-[calc(--spacing(3)-1px)] text-center text-foreground tabular-nums in-data-[size=lg]:leading-9.5 in-data-[size=sm]:leading-7.5 leading-8.5 outline-none sm:h-7.5 sm:in-data-[size=lg]:h-8.5 sm:in-data-[size=sm]:h-6.5 sm:in-data-[size=lg]:leading-8.5 sm:in-data-[size=sm]:leading-8.5 sm:leading-7.5',
        className,
      )}
      data-slot="number-field-input"
      {...props}
    />
  )
}

export interface NumberFieldScrubAreaProps
  extends NumberFieldPrimitive.ScrubArea.Props {
  /** Text of the label that scrubs the value when dragged; it is linked to the input. */
  label: string
}

/**
 * A label that changes the value when dragged sideways, showing a resize cursor while scrubbing.
 * It must be rendered inside `NumberField`; otherwise it throws.
 */
export function NumberFieldScrubArea({
  className,
  label,
  ...props
}: NumberFieldScrubAreaProps): React.ReactElement {
  const context = React.useContext(NumberFieldContext)

  if (!context) {
    throw new Error(
      'NumberFieldScrubArea must be used within a NumberField component for accessibility.',
    )
  }

  return (
    <NumberFieldPrimitive.ScrubArea
      className={cn('flex cursor-ew-resize', className)}
      data-slot="number-field-scrub-area"
      {...props}
    >
      <Label className="cursor-ew-resize" htmlFor={context.fieldId}>
        {label}
      </Label>
      <NumberFieldPrimitive.ScrubAreaCursor className="drop-shadow-[0_1px_1px_#0008] filter">
        <CursorGrowIcon aria-hidden="true" />
      </NumberFieldPrimitive.ScrubAreaCursor>
    </NumberFieldPrimitive.ScrubArea>
  )
}

/** The cursor shown over the page while a `NumberFieldScrubArea` is dragged. */
export function CursorGrowIcon(
  props: React.ComponentProps<'svg'>,
): React.ReactElement {
  return (
    <svg
      aria-hidden="true"
      fill="black"
      height="14"
      stroke="white"
      viewBox="0 0 24 14"
      width="26"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <path d="M19.5 5.5L6.49737 5.51844V2L1 6.9999L6.5 12L6.49737 8.5L19.5 8.5V12L25 6.9999L19.5 2V5.5Z" />
    </svg>
  )
}

export { NumberFieldPrimitive }
