import {
  CaretDoubleLeftIcon,
  CaretDoubleRightIcon,
  CaretLeftIcon,
  CaretRightIcon,
  type Icon,
} from '@phosphor-icons/react'
import { Button } from '@tc96/primitives/button'
import {
  Pagination,
  PaginationContent,
  PaginationItem,
} from '@tc96/primitives/pagination'

export interface RecordsPagerProps {
  readonly label: string
  readonly onPageChange: (page: number) => void
  readonly page: number
  readonly pageCount: number
}

export function RecordsPager({
  label,
  onPageChange,
  page,
  pageCount,
}: RecordsPagerProps) {
  const step = (
    name: string,
    StepIcon: Icon,
    target: number,
    ends: boolean,
  ) => (
    <PaginationItem>
      <Button
        aria-label={name}
        disabled={ends}
        onClick={() => onPageChange(target)}
        size="icon-sm"
        variant="ghost"
      >
        <StepIcon aria-hidden="true" />
      </Button>
    </PaginationItem>
  )

  return (
    <Pagination aria-label={label} className="mx-0 ml-auto w-auto py-2">
      <PaginationContent>
        {step('Primeira página', CaretDoubleLeftIcon, 1, page <= 1)}
        {step('Página anterior', CaretLeftIcon, page - 1, page <= 1)}
        <PaginationItem>
          <span
            aria-current="page"
            className="px-2 text-muted-foreground text-sm tabular-nums"
          >
            {page} / {pageCount}
          </span>
        </PaginationItem>
        {step('Próxima página', CaretRightIcon, page + 1, page >= pageCount)}
        {step(
          'Última página',
          CaretDoubleRightIcon,
          pageCount,
          page >= pageCount,
        )}
      </PaginationContent>
    </Pagination>
  )
}
