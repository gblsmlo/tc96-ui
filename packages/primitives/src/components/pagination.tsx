'use client'

import { mergeProps } from '@base-ui/react/merge-props'
import { useRender } from '@base-ui/react/use-render'
import {
  CaretLeftIcon,
  CaretRightIcon,
  DotsThreeIcon,
} from '@phosphor-icons/react'
import type * as React from 'react'
import { cn } from '@tc96/utils'
import { usePrimitiveTexts } from '@tc96/primitives/lib/locale'
import { type Button, buttonVariants } from '@tc96/primitives/button'
import { ignoreClick } from '../internal/ignore-click'

/** The `nav` landmark of a page selector, labelled "pagination" by default, centered in its container. */
export function Pagination({
  className,
  ...props
}: React.ComponentProps<'nav'>): React.ReactElement {
  return (
    <nav
      aria-label="pagination"
      className={cn('mx-auto flex w-full justify-center', className)}
      data-slot="pagination"
      {...props}
    />
  )
}

/** The list that holds the page items in a row. */
export function PaginationContent({
  className,
  ...props
}: React.ComponentProps<'ul'>): React.ReactElement {
  return (
    <ul
      className={cn('flex flex-row items-center gap-1', className)}
      data-slot="pagination-content"
      {...props}
    />
  )
}

/** One entry of the list: a `PaginationLink`, `PaginationPrevious`, `PaginationNext` or `PaginationEllipsis`. */
export function PaginationItem({
  ...props
}: React.ComponentProps<'li'>): React.ReactElement {
  return <li data-slot="pagination-item" {...props} />
}

export type PaginationLinkProps = {
  /** Marks the link as the current page: outline style, `aria-current="page"` and `data-active`. */
  isActive?: boolean
  /** For a page that does not exist, such as the one before the first. The link loses its `href` and ignores clicks, but keeps its focus and its place in the tab order. */
  disabled?: boolean
  /** Button size of the link: `icon` by default, so a page number is a square, and `default` for the previous and next links. `icon-sm` with `sm`, or `icon-lg` with `lg`, change the whole row. */
  size?: React.ComponentProps<typeof Button>['size']
} & useRender.ComponentProps<'a'>

/** A page link styled as a button: `outline` when active, `ghost` otherwise. An `a` by default; use `render` to swap the element, which keeps the look. Sets `aria-current="page"` and `data-active` when `isActive`. */
export function PaginationLink({
  className,
  disabled = false,
  isActive,
  size = 'icon',
  render,
  ...props
}: PaginationLinkProps): React.ReactElement {
  const defaultProps = {
    'aria-current': isActive ? ('page' as const) : undefined,
    className: cn(
      buttonVariants({ size, variant: isActive ? 'outline' : 'ghost' }),
      className,
    ),
    'data-active': isActive,
    'data-slot': 'pagination-link',
  }
  const disabledProps = disabled
    ? {
        'aria-disabled': true,
        'data-disabled': '',
        href: undefined,
        onClickCapture: ignoreClick,
        role: render ? undefined : 'link',
        tabIndex: 0,
      }
    : {}

  return useRender({
    defaultTagName: 'a',
    props: mergeProps<'a'>(defaultProps, props, disabledProps),
    render,
  })
}

/** The link to the previous page. Below the `sm` breakpoint it shows only the icon; its accessible name stays "Go to previous page", or the text of the `LocaleProvider`, unless `aria-label` says otherwise. `children` replaces the visible "Previous". */
export function PaginationPrevious({
  children,
  className,
  ...props
}: React.ComponentProps<typeof PaginationLink>): React.ReactElement {
  const texts = usePrimitiveTexts()
  return (
    <PaginationLink
      aria-label={texts.previousPage}
      className={cn('max-sm:aspect-square max-sm:p-0', className)}
      size="default"
      {...props}
    >
      <CaretLeftIcon aria-hidden="true" className="sm:-ms-1" />
      <span className="max-sm:hidden">
        {children === undefined ? texts.previous : children}
      </span>
    </PaginationLink>
  )
}

/** The link to the next page. Below the `sm` breakpoint it shows only the icon; its accessible name stays "Go to next page", or the text of the `LocaleProvider`, unless `aria-label` says otherwise. `children` replaces the visible "Next". */
export function PaginationNext({
  children,
  className,
  ...props
}: React.ComponentProps<typeof PaginationLink>): React.ReactElement {
  const texts = usePrimitiveTexts()
  return (
    <PaginationLink
      aria-label={texts.nextPage}
      className={cn('max-sm:aspect-square max-sm:p-0', className)}
      size="default"
      {...props}
    >
      <span className="max-sm:hidden">
        {children === undefined ? texts.next : children}
      </span>
      <CaretRightIcon aria-hidden="true" className="sm:-me-1" />
    </PaginationLink>
  )
}

/** A placeholder for skipped pages, hidden from assistive technology. */
export function PaginationEllipsis({
  className,
  ...props
}: React.ComponentProps<'span'>): React.ReactElement {
  return (
    <span
      aria-hidden
      className={cn('flex min-w-7 justify-center', className)}
      data-slot="pagination-ellipsis"
      {...props}
    >
      <DotsThreeIcon aria-hidden="true" className="size-5 sm:size-4" />
    </span>
  )
}
