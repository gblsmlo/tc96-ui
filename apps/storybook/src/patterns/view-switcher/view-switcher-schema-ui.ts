import {
  defineViewSwitcher,
  type ViewSwitcherActionName,
} from '@tc96/ui/patterns'

export interface ContactsViewSwitcherOptions {
  canDelete: boolean
  search: boolean
}

export function createContactsViewSwitcherSchema({
  canDelete,
  search,
}: Readonly<ContactsViewSwitcherOptions>) {
  const actions: readonly ViewSwitcherActionName[] = canDelete
    ? ['duplicate', 'delete']
    : ['duplicate']
  return defineViewSwitcher({
    groups: [
      { actions, id: 'favorites', label: 'Favoritos', showLabel: true },
      { actions, id: 'views', label: 'Views' },
    ],
    labels: {
      create: 'Criar nova view',
      delete: 'Excluir',
      duplicate: 'Duplicar',
      empty: 'Nenhuma view encontrada',
      trigger: 'Selecionar view',
    },
    search: search
      ? { label: 'Buscar views', placeholder: 'Buscar views...' }
      : undefined,
  })
}

export const fixedAndSavedViewSwitcherSchema = defineViewSwitcher({
  defaultView: 'all',
  groups: [
    {
      id: 'fixed',
      label: 'Views',
      searchable: false,
      views: [
        { id: 'all', label: 'Todas as pessoas' },
        { id: 'mine', label: 'Minhas pessoas' },
      ],
    },
    {
      actions: ['rename', 'duplicate', 'delete', 'update'],
      id: 'saved',
      label: 'Salvas',
      showLabel: true,
    },
  ],
  labels: {
    create: 'Criar nova view',
    delete: 'Excluir',
    duplicate: 'Duplicar',
    empty: 'Nenhuma view encontrada',
    modified: '{label} (alterada)',
    rename: 'Renomear',
    trigger: 'Selecionar view',
    update: 'Atualizar “{label}”',
  },
  search: { label: 'Buscar views', placeholder: 'Buscar views...' },
})
