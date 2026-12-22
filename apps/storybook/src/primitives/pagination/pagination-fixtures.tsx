import { Button } from '@tc96/primitives/button'
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  type PaginationLinkProps,
  PaginationNext,
  PaginationPrevious,
} from '@tc96/primitives/pagination'
import type { ComponentProps } from 'react'

const pages = [1, 2, 3] as const

export type PagesProps = ComponentProps<typeof Pagination> & {
  asButtons?: boolean
  asRenderedLinks?: boolean
  ellipsis?: boolean
  firstPage?: boolean
  linkSize?: PaginationLinkProps['size']
  next?: boolean
  numbers?: boolean
  onPageChange?: (page: number) => void
  previous?: boolean
}

export const Pages = ({
  asButtons,
  asRenderedLinks,
  ellipsis = true,
  firstPage,
  linkSize,
  next = true,
  numbers = true,
  onPageChange,
  previous = true,
  ...props
}: PagesProps) => {
  const activePage = firstPage ? 1 : 2
  const pageTarget = (page: number) =>
    asButtons
      ? {
          onClick: () => onPageChange?.(page),
          render: (
            <Button
              size="icon"
              variant={page === activePage ? 'outline' : 'ghost'}
            />
          ),
        }
      : asRenderedLinks
        ? { render: <a href={`#page-${page}`} />, size: linkSize }
        : { href: `#page-${page}`, size: linkSize }
  const edgeTarget = (page: number) =>
    asButtons
      ? {
          onClick: () => onPageChange?.(page),
          render: <Button size="default" variant="ghost" />,
        }
      : { href: `#page-${page}` }

  return (
    <Pagination {...props}>
      <PaginationContent>
        {previous ? (
          <PaginationItem>
            <PaginationPrevious disabled={firstPage} {...edgeTarget(1)} />
          </PaginationItem>
        ) : null}
        {(numbers ? pages : []).map((page) => (
          <PaginationItem key={page}>
            <PaginationLink
              isActive={page === activePage}
              {...pageTarget(page)}
            >
              {page}
            </PaginationLink>
          </PaginationItem>
        ))}
        {ellipsis ? (
          <PaginationItem>
            <PaginationEllipsis />
          </PaginationItem>
        ) : null}
        {next ? (
          <PaginationItem>
            <PaginationNext {...edgeTarget(3)} />
          </PaginationItem>
        ) : null}
      </PaginationContent>
    </Pagination>
  )
}
