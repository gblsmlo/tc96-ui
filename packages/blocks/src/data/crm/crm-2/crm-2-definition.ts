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
import type { CrmContactsCompany } from '../shared/types'

export const crm2Definition = defineCollection({
  ...crmContactsBase,
  key: 'crm-companies',
  record: {
    type: collectionType<CrmContactsCompany>(),
    key: 'id',
    label: 'name',
  },
  columns: [
    { id: 'name', size: 280, loading: 'title' },
    { id: 'phone', size: 200, loading: 'text' },
    { id: 'document', size: 220, loading: 'text' },
    { id: 'sector', size: 180, loading: 'badge' },
    { id: 'tags', size: 220, loading: 'badge' },
  ],
  actions: {
    sector: { on: 'selection', choices: 'sectors', icon: 'sector' },
    ...crmContactsArchiveActions,
  },
  defaults: { view: 'companies', sort: { id: 'name', direction: 'asc' } },
  labels: {
    ...crmContactsLabels,
    columns: {
      name: 'Empresa',
      phone: 'Telefone',
      document: 'CNPJ',
      sector: 'Setor',
      tags: crmContactsLabels.filters.tags,
    },
    actions: {
      sector: 'Definir setor',
      archive: 'Arquivar',
      unarchive: 'Desarquivar',
    },
  },
  texts: {
    ...crmContactsTexts,
    create: 'Nova empresa',
    empty: 'Nenhuma empresa cadastrada.',
    emptyFiltered: 'Nenhuma empresa com esses filtros.',
    errorTitle: 'Não foi possível listar as empresas',
    loading: 'Carregando empresas',
    noDocument: 'Sem CNPJ',
    noSector: 'Sem setor',
    pagination: 'Paginação de empresas',
    search: 'Buscar empresas',
    selectAll: 'Selecionar todas as empresas',
    selectionActions: 'Ações das empresas selecionadas',
    title: 'Empresas',
    toolbar: 'Controles de empresas',
  },
})
