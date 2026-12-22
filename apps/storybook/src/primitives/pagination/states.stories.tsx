import { Pagination } from '@tc96/primitives/pagination'
import preview from '../../../.storybook/preview'
import { Pages } from './pagination-fixtures.tsx'

const meta = preview.meta({
  title: 'Primitives/Pagination/States',
  component: Pagination,
  tags: ['!autodocs'],
  render: (args) => <Pages {...args} />,
})

/** The reader is on the first page; there is no earlier one to go to. */
export const PreviousDisabled = meta.story({
  render: (args) => <Pages {...args} firstPage />,
})
