import type { ArgTypes } from '@storybook/react-vite'
import type { StatsFinanceAccountStatus } from '@tc96/ui/blocks/application/stats/finance'

export interface StatsFinanceControls {
  currency: 'BRL' | 'USD'
  error: boolean
  pending: boolean
  scope: 'account' | 'all'
  status: StatsFinanceAccountStatus | 'none'
  trend: boolean
}

export const statsFinanceControlArgs: StatsFinanceControls = {
  currency: 'BRL',
  error: false,
  pending: false,
  scope: 'account',
  status: 'pending',
  trend: true,
}

export const statsFinanceControlArgTypes: Partial<
  ArgTypes<StatsFinanceControls>
> = {
  currency: {
    control: 'inline-radio',
    description: 'The `currency` prop of every amount.',
    options: ['BRL', 'USD'],
  },
  error: {
    control: 'boolean',
    description: 'The `error` prop: renders the error surface.',
  },
  pending: {
    control: 'boolean',
    description: 'The `pending` prop: renders the skeleton.',
  },
  scope: {
    control: 'inline-radio',
    description:
      'The `scope` of `summary`: `account` names the account in the captions, `all` says the balance is aggregated.',
    options: ['account', 'all'],
  },
  status: {
    control: 'select',
    description:
      'The `status` of a one-account `summary`, shown under Saldo final; `none` removes it.',
    options: ['none', 'reconciled', 'pending', 'divergent'],
  },
  trend: {
    control: 'boolean',
    description:
      'Passes `inflowChange`, `outflowChange` and `previousPeriod`; off, Entradas and Saídas have no trend.',
  },
}
