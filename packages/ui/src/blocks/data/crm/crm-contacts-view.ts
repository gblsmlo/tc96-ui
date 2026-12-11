import {
  collectionViewType,
  defineCollectionView,
} from '@tc96/ui/patterns/collection-view/core'
import {
  crmContactsArchivedChoices,
  crmContactsLeadStatuses,
  crmContactsSorts,
  crmContactsVariants,
} from './options'
import type { CrmContactsCompany, CrmContactsPerson } from './types'

const contacts = {
  layouts: { list: true, datatable: true },
  views: { items: crmContactsVariants, saved: true },
  sorts: crmContactsSorts,
  filters: {
    archived: { options: crmContactsArchivedChoices, icon: 'archived' },
    tags: { options: 'tags', multiple: true, icon: 'tags' },
    lead: { options: crmContactsLeadStatuses, icon: 'lead' },
  },
  events: { search: collectionViewType<string>() },
  create: {},
  pagination: true,
  selection: true,
  savePreference: true,
} as const

const contactLabels = {
  sorts: { name: 'Nome', created: 'Criação' },
  filters: { archived: 'Arquivados', tags: 'Tags', lead: 'Leads' },
  options: {
    archived: { include: 'Incluir arquivados', only: 'Somente arquivados' },
    lead: { open: 'Em aberto', won: 'Ganhos', lost: 'Perdidos' },
  },
  anyValue: { archived: 'Ocultar arquivados', lead: 'Todos os leads' },
  views: { people: 'Pessoas', companies: 'Empresas' },
} as const

const contactTexts = {
  archived: 'Arquivado',
  errorDescription: 'Confira a busca e os filtros.',
  noPhone: 'Sem telefone',
  savedViews: { savedViews: 'Minhas visões' },
  selectedCount: { one: '{count} selecionada', other: '{count} selecionadas' },
  viewCount: { one: '{label}, {count} item', other: '{label}, {count} itens' },
  viewList: 'Contatos',
} as const

const archiveActions = {
  archive: { on: 'selection', icon: 'archive', when: { archived: false } },
  unarchive: { on: 'selection', icon: 'unarchive', when: { archived: true } },
} as const

export const crmPeopleView = defineCollectionView({
  ...contacts,
  key: 'crm-people',
  record: {
    type: collectionViewType<CrmContactsPerson>(),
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
  actions: archiveActions,
  defaults: { view: 'people', sort: { id: 'name', direction: 'asc' } },
  labels: {
    ...contactLabels,
    columns: {
      name: 'Pessoa',
      email: 'E-mail',
      phone: 'Telefone',
      document: 'CPF',
      tags: 'Tags',
    },
    actions: { archive: 'Arquivar', unarchive: 'Desarquivar' },
  },
  texts: {
    ...contactTexts,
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

export const crmCompaniesView = defineCollectionView({
  ...contacts,
  key: 'crm-companies',
  record: {
    type: collectionViewType<CrmContactsCompany>(),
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
    ...archiveActions,
  },
  defaults: { view: 'companies', sort: { id: 'name', direction: 'asc' } },
  labels: {
    ...contactLabels,
    columns: {
      name: 'Empresa',
      phone: 'Telefone',
      document: 'CNPJ',
      sector: 'Setor',
      tags: 'Tags',
    },
    actions: {
      sector: 'Definir setor',
      archive: 'Arquivar',
      unarchive: 'Desarquivar',
    },
  },
  texts: {
    ...contactTexts,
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
