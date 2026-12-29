'use client'

import { MagnifyingGlassIcon } from '@phosphor-icons/react'
import { Input, type InputProps } from '@tc96/primitives/input'
import { cn } from '@tc96/utils'
import type { VariantProps } from 'class-variance-authority'
import type * as React from 'react'
import { searchInputVariants } from '../lib/variants'

export type SearchInputProps = Omit<InputProps, 'variant'> &
  VariantProps<typeof searchInputVariants> & {
    /** The decorative icon at the start of the field. Defaults to a magnifying glass. */
    icon?: React.ReactNode
  }

/**
 * A search field with an icon at the start: give it an `aria-label`.
 * It looks like an `Input`; `outline` keeps everything but the background, for a field over another surface.
 */
export function SearchInput({
  className,
  icon = <MagnifyingGlassIcon aria-hidden="true" />,
  type = 'search',
  variant,
  ...props
}: SearchInputProps): React.ReactElement {
  return (
    <div className="relative w-full text-foreground" data-slot="search-input">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 start-px z-10 flex items-center ps-[calc(--spacing(3)-1px)] opacity-80 has-[+[data-size=sm]]:ps-[calc(--spacing(2.5)-1px)] [&_svg:not([class*='size-'])]:size-4.5 sm:[&_svg:not([class*='size-'])]:size-4 [&_svg]:-mx-0.5"
        data-slot="search-input-icon"
      >
        {icon}
      </div>
      <Input
        className={cn(
          '*:ps-[calc(--spacing(8.5)-1px)] sm:*:ps-[calc(--spacing(8)-1px)] data-[size=sm]:*:ps-[calc(--spacing(7.5)-1px)] sm:data-[size=sm]:*:ps-[calc(--spacing(7)-1px)]',
          searchInputVariants({ variant }),
          className,
        )}
        type={type}
        {...props}
      />
    </div>
  )
}
