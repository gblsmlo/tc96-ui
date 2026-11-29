import type { ArgTypes } from '@storybook/react-vite'
import {
  type Legal5ColumnId,
  type Legal5Mode,
  legal5ColumnIds,
} from '@tc96/ui/blocks/data/legal/legal-5'

export interface Legal5Controls {
  bulkActions: boolean
  catalogsLoading: boolean
  create: string
  editable: boolean
  empty: boolean
  groupBy: 'none' | 'owner' | 'phase'
  headerActions: boolean
  mode: Legal5Mode
  openable: boolean
  paginated: boolean
  savedViews: boolean
  title: string
  viewCounts: boolean
  visibleColumns: Legal5ColumnId[]
}

export const legal5ControlArgs: Legal5Controls = {
  bulkActions: true,
  catalogsLoading: false,
  create: 'Novo processo',
  editable: true,
  empty: false,
  groupBy: 'none',
  headerActions: true,
  mode: 'table',
  openable: true,
  paginated: true,
  savedViews: true,
  title: 'Processos',
  viewCounts: true,
  visibleColumns: legal5ColumnIds.filter((id) => id !== 'title'),
}

export const legal5ControlArgTypes: Partial<ArgTypes<Legal5Controls>> = {
  bulkActions: {
    control: 'boolean',
    description:
      'Passes `onSelectedIdsChange` and the four bulk callbacks; off, neither the Tabela nor the Lista has a select column and no action bar shows.',
  },
  catalogsLoading: {
    control: 'boolean',
    description:
      'Passes `phasesLoading`, `ownersLoading`, `clientsLoading` and `tagsLoading`; on, the Fase, Responsável, Cliente and Tags filters of Exibição show skeleton rows and the tag picker of a row says it is loading.',
  },
  create: {
    control: 'text',
    description: 'Text of `labels.create`, the primary toolbar action.',
  },
  editable: {
    control: 'boolean',
    description:
      'Passes `onPhaseChange`, `onOwnerChange`, `onTagsChange` and `onUnarchive`; off, Fase, Responsável and Tags are read-only and Desarquivar is not rendered.',
  },
  empty: {
    control: 'boolean',
    description:
      'Passes no records, which renders the empty message of the active view.',
  },
  groupBy: {
    control: 'inline-radio',
    description:
      'The grouping of the Tabela and the Lista; Agrupar in Exibição changes it too, shows the choice beside its name and calls `onGroupByChange`.',
    options: ['none', 'phase', 'owner'],
  },
  headerActions: {
    control: 'boolean',
    description:
      'Passes `onSearchChange` and `onCreate`; on, the search field sits before Exibição and Novo processo after it; off, the toolbar keeps only the views and Exibição.',
  },
  mode: {
    control: 'inline-radio',
    description:
      'The active layout; the mode tabs at the top of Exibição change it too and call `onModeChange`. Colunas exibidas shows only in the Tabela.',
    options: ['table', 'list'],
  },
  openable: {
    control: 'boolean',
    description: 'Passes `onOpen`; on, a row and a list title open the record.',
  },
  paginated: {
    control: 'boolean',
    description:
      'Passes `page`, `pageCount`, `pageSize` and `total`; off, the footer is not rendered.',
  },
  savedViews: {
    control: 'boolean',
    description:
      'Passes `savedViews`, `savedViewId`, `savedViewModified`, the saved view callbacks and `onSavePreference`; on, the switcher lists Minhas visões after the views and Exibição ends with Salvar preferência.',
  },
  title: {
    control: 'text',
    description:
      'Text of `labels.title`: the name of the section and of the table.',
  },
  viewCounts: {
    control: 'boolean',
    description:
      'Passes `counts`; on, each view in the switcher popup shows its count and is named by `labels.viewCountName`.',
  },
  visibleColumns: {
    control: 'check',
    description:
      'Passes `visibleColumns`; the Tabela renders only these columns beside the title, and the switches of Colunas exibidas in Exibição change them and call `onVisibleColumnsChange`.',
    options: legal5ColumnIds.filter((id) => id !== 'title'),
  },
}
