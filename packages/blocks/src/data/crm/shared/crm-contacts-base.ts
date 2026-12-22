import { collectionType } from '@tc96/patterns/collection/core'
import {
  crmContactsArchivedChoices,
  crmContactsLeadStatuses,
  crmContactsSorts,
  crmContactsVariants,
} from './crm-contacts-options'

export const crmContactsBase = {
  layouts: { list: true, datatable: true },
  views: { items: crmContactsVariants, saved: true },
  sorts: crmContactsSorts,
  filters: {
    archived: { options: crmContactsArchivedChoices, icon: 'archived' },
    tags: { options: 'tags', multiple: true, icon: 'tags' },
    lead: { options: crmContactsLeadStatuses, icon: 'lead' },
  },
  events: { search: collectionType<string>() },
  create: {},
  pagination: true,
  selection: true,
  savePreference: true,
} as const

export const crmContactsLabels = {
  sorts: { name: 'Nome', created: 'Criação' },
  filters: { archived: 'Arquivados', tags: 'Tags', lead: 'Leads' },
  options: {
    archived: { include: 'Incluir arquivados', only: 'Somente arquivados' },
    lead: { open: 'Em aberto', won: 'Ganhos', lost: 'Perdidos' },
  },
  anyValue: { archived: 'Ocultar arquivados', lead: 'Todos os leads' },
  views: { people: 'Pessoas', companies: 'Empresas' },
} as const

export const crmContactsTexts = {
  archived: 'Arquivado',
  errorDescription: 'Confira a busca e os filtros.',
  noPhone: 'Sem telefone',
  savedViews: { savedViews: 'Minhas visões' },
  selectedCount: { one: '{count} selecionada', other: '{count} selecionadas' },
  viewCount: { one: '{label}, {count} item', other: '{label}, {count} itens' },
  viewList: 'Contatos',
} as const

export const crmContactsArchiveActions = {
  archive: { on: 'selection', icon: 'archive', when: { archived: false } },
  unarchive: { on: 'selection', icon: 'unarchive', when: { archived: true } },
} as const
