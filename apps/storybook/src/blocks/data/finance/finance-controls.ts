import type { ArgTypes } from '@storybook/react-vite'
import {
  type FinanceContext,
  financeContexts,
} from '@tc96/ui/blocks/data/finance'

export interface FinanceControls {
  bulkActions: boolean
  catalogsLoading: boolean
  context: FinanceContext
  editable: boolean
  exportable: boolean
  groupBy: 'case' | 'client' | 'kind' | 'none' | 'owner' | 'stage'
  headerActions: boolean
  openable: boolean
  paginated: boolean
  savedViews: boolean
  state: 'empty' | 'error' | 'pending' | 'ready'
  viewCounts: boolean
}

export const financeControlArgs: FinanceControls = {
  bulkActions: true,
  catalogsLoading: false,
  context: 'entries',
  editable: true,
  exportable: true,
  groupBy: 'none',
  headerActions: true,
  openable: true,
  paginated: true,
  savedViews: true,
  state: 'ready',
  viewCounts: true,
}

export const financeControlArgTypes: Partial<ArgTypes<FinanceControls>> = {
  bulkActions: {
    control: 'boolean',
    description:
      'Passes `onSelectedIdsChange` and the bulk callbacks of the context; off, the table has no select column and no action bar shows. `statement` and `clientMoney` have no selection.',
  },
  catalogsLoading: {
    control: 'boolean',
    description:
      'Passes `ownersLoading` and `accountsLoading`; on, the Responsável and Conta filters of Exibição show skeleton rows.',
  },
  context: {
    control: 'select',
    description:
      'The financial record the block lists: Lançamentos, Cobrança, Extrato, Valores de clientes or Pagamentos. Each context brings its columns, views, sorts and stage.',
    options: financeContexts,
  },
  editable: {
    control: 'boolean',
    description:
      'Passes the in-row edit callbacks of `entries` (`onDueChange`, `onAmountChange`, `onOwnerChange`, `onAccountChange`, `onCategoryChange`) and `onStageChange` of `entries`, `payments` and `receivables`; off, those cells are read-only. A record still needs its own `canEdit*` permission.',
  },
  exportable: {
    control: 'boolean',
    description:
      'Passes `onExport`; on, the Exportar button (Exportar mês in `statement`) sits before the create button.',
  },
  groupBy: {
    control: 'select',
    description:
      'The grouping of the rows. Agrupar in Exibição changes it too; a grouping the context does not offer falls back to none.',
    options: ['none', 'stage', 'kind', 'client', 'case', 'owner'],
  },
  headerActions: {
    control: 'boolean',
    description:
      'Passes `onCreate` to `entries` and `receivables`; on, the create button sits after Exibição.',
  },
  openable: {
    control: 'boolean',
    description: 'Passes `onOpen`; on, a row opens its record.',
  },
  paginated: {
    control: 'boolean',
    description:
      'Passes `page`, `pageCount`, `pageSize` and `total`; the footer renders only with records.',
  },
  savedViews: {
    control: 'boolean',
    description:
      'Passes the saved views and `onSavePreference` to `entries`; on, the switcher lists Minhas visões and Exibição ends with Salvar preferência.',
  },
  state: {
    control: 'inline-radio',
    description:
      'The load state: `ready` renders the records, `empty` passes none (the empty message of the active view), `pending` passes `pending` (the skeleton) and `error` passes `error` with `onRetry` (the error surface with Tentar novamente).',
    options: ['ready', 'empty', 'pending', 'error'],
  },
  viewCounts: {
    control: 'boolean',
    description:
      'Passes `counts`; on, each view in the switcher popup shows its count.',
  },
}
