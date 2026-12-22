import { Pagination } from '@tc96/primitives/pagination'
import preview from '../../../.storybook/preview'
import { Pages } from './pagination-fixtures.tsx'

const meta = preview.meta({
  title: 'Primitives/Pagination/Layouts',
  component: Pagination,
  tags: ['!autodocs'],
  render: (args) => <Pages {...args} />,
})

/** When every page fits in the row. */
export const WithoutEllipsis = meta.story({
  render: (args) => <Pages {...args} ellipsis={false} />,
})

/** When the reader jumps to a page by its number only. */
export const WithoutPreviousAndNext = meta.story({
  render: (args) => <Pages {...args} next={false} previous={false} />,
})

/** When the number of pages is unknown or does not matter. */
export const WithoutPageNumbers = meta.story({
  render: (args) => <Pages {...args} ellipsis={false} numbers={false} />,
})
