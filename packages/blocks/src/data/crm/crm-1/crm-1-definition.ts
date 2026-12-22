import {
  collectionType,
  defineCollection,
} from '@tc96/patterns/collection/core'
import {
  crmContactsArchiveActions,
  crmContactsBase,
  crmContactsLabels,
  crmContactsTexts,
} from '../shared/crm-contacts-base'
import type { CrmContactsPerson } from '../shared/types'

export const crm1Definition = defineCollection({
  ...crmContactsBase,
  key: 'crm-people',
  record: {
    type: collectionType<CrmContactsPerson>(),
    key: 'id',
    label: 'name',
  },
  columns: [
    { id: 'name', size: 280, loading: 'title' },
    { id: 'email', size: 260, loading: 'text' },
    { id: 'phone', size: 200, loading: 'text' },
    { id: 'document', size: 220, loading: 'text' },
    { id: 'tags', size: 220, loading: 'badge' },
  ],
  actions: crmContactsArchiveActions,
  defaults: { view: 'people', sort: { id: 'name', direction: 'asc' } },
  labels: {
    ...crmContactsLabels,
    columns: {
      name: 'Pessoa',
      email: 'E-mail',
      phone: 'Telefone',
      document: 'CPF',
      tags: crmContactsLabels.filters.tags,
    },
    actions: { archive: 'Arquivar', unarchive: 'Desarquivar' },
  },
  texts: {
    ...crmContactsTexts,
    copyEmail: 'Copiar e-mail',
    create: 'Nova pessoa',
    empty: 'Nenhuma pessoa cadastrada.',
    emptyFiltered: 'Nenhuma pessoa com esses filtros.',
    errorTitle: 'Não foi possível listar as pessoas',
    loading: 'Carregando pessoas',
    noDocument: 'Sem CPF',
    noEmail: 'Sem e-mail',
    pagination: 'Paginação de pessoas',
    search: 'Buscar pessoas',
    selectAll: 'Selecionar todas as pessoas',
    selectionActions: 'Ações das pessoas selecionadas',
    title: 'Pessoas',
    toolbar: 'Controles de pessoas',
  },
})
