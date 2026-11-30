import type { ArgTypes } from '@storybook/react-vite'
import {
  type Legal1Context,
  type Legal1Mode,
  legal1Contexts,
} from '@tc96/ui/blocks/data/legal/legal-1'

export interface Legal1Controls {
  bulkActions: boolean
  catalogsLoading: boolean
  context: Legal1Context
  editable: boolean
  groupBy: 'none' | 'owner' | 'stage'
  headerActions: boolean
  mode: Legal1Mode
  openable: boolean
  paginated: boolean
  savedViews: boolean
  state: 'empty' | 'error' | 'pending' | 'ready'
  viewCounts: boolean
}

export const legal1ControlArgs: Legal1Controls = {
  bulkActions: true,
  catalogsLoading: false,
  context: 'matters',
  editable: true,
  groupBy: 'none',
  headerActions: true,
  mode: 'table',
  openable: true,
  paginated: true,
  savedViews: true,
  state: 'ready',
  viewCounts: true,
}

export const legal1ControlArgTypes: Partial<ArgTypes<Legal1Controls>> = {
  bulkActions: {
    control: 'boolean',
    description:
      'Passes `onSelectedIdsChange` and the bulk callbacks; off, the Tabela has no select column and no action bar shows.',
  },
  catalogsLoading: {
    control: 'boolean',
    description:
      'Passes `phasesLoading`, `ownersLoading`, `clientsLoading` and `tagsLoading`; on, those filters of Exibição show skeleton rows.',
  },
  context: {
    control: 'select',
    description:
      'The legal record the block lists: Processos e casos, Prazos, Publicações, Monitoramento, Contratos, Honorários or Clientes. Each context brings its columns, views, sorts and stage.',
    options: legal1Contexts,
  },
  editable: {
    control: 'boolean',
    description:
      'Passes `onStageChange`, `onOwnerChange` and `onTagsChange`; off, the stage, the owner and the tags are read-only and a Kanban card does not move.',
  },
  groupBy: {
    control: 'inline-radio',
    description:
      'The grouping: the rows of the Tabela or the columns of the Kanban. Agrupar in Exibição changes it too; the Kanban has no Nenhum and falls back to the stage.',
    options: ['none', 'stage', 'owner'],
  },
  headerActions: {
    control: 'boolean',
    description:
      'Passes `onCreate`; on, the create button sits after Exibição.',
  },
  mode: {
    control: 'inline-radio',
    description:
      'The active layout; Publicações has no stage, so it offers only the Tabela.',
    options: ['table', 'kanban'],
  },
  openable: {
    control: 'boolean',
    description: 'Passes `onOpen`; on, a row and a card open the record.',
  },
  paginated: {
    control: 'boolean',
    description:
      'Passes `page`, `pageCount`, `pageSize` and `total`; the footer renders only in the Tabela.',
  },
  savedViews: {
    control: 'boolean',
    description:
      'Passes the saved views and `onSavePreference`; on, the switcher lists Minhas visões and Exibição ends with Salvar preferência.',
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
