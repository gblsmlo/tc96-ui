import { RecordGroup } from '@tc96/patterns'
import { fn } from 'storybook/test'
import preview from '../../../.storybook/preview'
import { RecordGroupCanvas, recordGroupArgs } from './record-group-fixtures'

const meta = preview.meta({
  args: {
    ...recordGroupArgs,
    add: { ...recordGroupArgs.add, onClick: fn() },
  },
  component: RecordGroup,
  decorators: [RecordGroupCanvas],
  tags: ['!autodocs'],
  title: 'Patterns/RecordGroup/States',
})

/** The rows are out of the way; the user opens them from the title. */
export const Closed = meta.story({ args: { defaultOpen: false } })

/** The values are on their way; the user already reads the labels. */
export const Loading = meta.story({
  args: { loading: true, loadingLabel: 'Loading the contract' },
})

/** There is no row to read; the user can still add the first one. */
export const Empty = meta.story({
  args: {
    children: undefined,
    empty: true,
    emptyLabel: 'No properties yet',
    open: true,
  },
})

/** The rows could not be loaded; the user reads why. */
export const Failed = meta.story({
  args: {
    children: undefined,
    error: 'The contract could not be loaded.',
  },
})
