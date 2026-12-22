import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from '@tc96/primitives/pagination'
import preview from '../../../.storybook/preview'
import { Pages } from './pagination-fixtures.tsx'

const meta = preview.meta({
  title: 'Primitives/Pagination',
  component: Pagination,
  subcomponents: {
    PaginationContent,
    PaginationEllipsis,
    PaginationItem,
    PaginationLink,
    PaginationNext,
    PaginationPrevious,
  },
  tags: ['autodocs'],
  render: (args) => <Pages {...args} />,
})

export const Default = meta.story()
