import { defineViewSwitcher } from '@tc96/ui/patterns'

export const contactsViewSwitcherSchema = defineViewSwitcher({
  groups: [
    {
      actions: ['duplicate', 'delete'],
      id: 'favorites',
      label: 'Favoritos',
      showLabel: true,
    },
    { actions: ['duplicate', 'delete'], id: 'views', label: 'Views' },
  ],
  labels: {
    create: 'Criar nova view',
    delete: 'Excluir',
    duplicate: 'Duplicar',
    empty: 'Nenhuma view encontrada',
    trigger: 'Selecionar view',
  },
  search: { label: 'Buscar views', placeholder: 'Buscar views...' },
})

export const contactsViewSwitcherSchemaWithoutSearch = defineViewSwitcher({
  ...contactsViewSwitcherSchema,
  search: undefined,
})
