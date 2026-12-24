import { ScatterChart, type ScatterChartProps } from '@tc96/patterns'
import type { ComponentType } from 'react'
import preview from '../../../../.storybook/preview'
import { type Account, accounts } from '../fixtures/accounts'
import { accountsArgs } from './scatter-chart-fixtures'

const meta = preview.meta({
  title: 'Patterns/Charts/ScatterChart/States',
  component: ScatterChart as ComponentType<ScatterChartProps<Account>>,
  parameters: { layout: 'padded' },
  tags: ['!autodocs'],
  args: accountsArgs,
})

/** The query returned no account. */
export const Empty = meta.story({ args: { data: [] } })

/** Every account has the same number of seats, so every point has the middle size. */
export const EqualSizes = meta.story({
  args: { data: accounts.map((account) => ({ ...account, seats: 50 })) },
})

/** A filter left one segment, which keeps the first color. */
export const SingleSegment = meta.story({
  args: {
    data: accounts.filter((account) => account.segment === 'Enterprise'),
  },
})
