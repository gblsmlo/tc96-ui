import { defineStatusAppearance } from '@tc96/ui/lib/vocabulary'
import type {
  Legal9BillingModel,
  Legal9GroupBy,
  Legal9Mode,
  Legal9Sort,
  Legal9Status,
} from './types'

export const legal9Modes: readonly Legal9Mode[] = ['table', 'list']

export const legal9Statuses: readonly Legal9Status[] = ['active', 'closed']

export const legal9BillingModels: readonly Legal9BillingModel[] = [
  'fixed',
  'hourly',
  'subscription',
  'contingency',
  'other',
]

export const legal9Sorts: readonly Legal9Sort[] = ['updated', 'title', 'amount']

export const legal9Groupings: readonly Legal9GroupBy[] = [
  'status',
  'billingModel',
  'owner',
]

export const legal9StatusAppearance = defineStatusAppearance<Legal9Status>({
  active: 'in-progress',
  closed: 'done',
})

export const pickLegal9 = <TValue extends string>(
  values: readonly TValue[],
  value: string | null,
): TValue | null => values.find((item) => item === value) ?? null
