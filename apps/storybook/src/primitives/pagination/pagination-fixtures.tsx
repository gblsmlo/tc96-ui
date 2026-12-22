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
const activePage = 2

export type PagesProps = ComponentProps<typeof Pagination> & {
  asButtons?: boolean
  ellipsis?: boolean
  linkSize?: PaginationLinkProps['size']
  next?: boolean
  numbers?: boolean
  onPageChange?: (page: number) => void
  previous?: boolean
}

export const Pages = ({
  asButtons,
  ellipsis = true,
  linkSize,
  next = true,
  numbers = true,
  onPageChange,
  previous = true,
  ...props
}: PagesProps) => {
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
            <PaginationPrevious {...edgeTarget(1)} />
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
