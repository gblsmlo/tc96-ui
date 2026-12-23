import { CollectionPagination } from '@tc96/patterns'
import { collectionPaginationTextsPtBr } from '../../../vocabulary/pt-br/patterns/collection.ts'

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
  return (
    <CollectionPagination
      onPageChange={onPageChange}
      page={page}
      pageCount={pageCount}
      texts={{ ...collectionPaginationTextsPtBr, pagination: label }}
    />
  )
}
