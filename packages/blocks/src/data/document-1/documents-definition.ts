import {
  collectionType,
  defineCollection,
} from '@tc96/patterns/collection/core'
import {
  documentsSorts,
  documentsTypes,
  documentsViews,
} from './documents-options'
import type { DocumentsRow } from './types'

const typeLabels = {
  audio: 'Áudio',
  document: 'Documento',
  image: 'Imagem',
  link: 'Weblink',
  note: 'Nota',
  video: 'Vídeo',
} as const

const columnLabels = {
  access: 'Visibilidade',
  createdAt: 'Criado em',
  createdBy: 'Criado por',
  name: 'Nome',
  size: 'Tamanho',
  type: 'Tipo',
} as const

export const documentsDefinition = defineCollection({
  key: 'document-1',
  record: {
    type: collectionType<DocumentsRow>(),
    key: 'id',
    label: 'name',
    openWhen: { settled: true },
    stickyWhen: { pinned: true },
  },
  layouts: { datatable: true, gallery: true },
  views: { all: true, items: documentsViews, saved: true },
  columns: [
    { id: 'name', size: 420, loading: 'title' },
    { id: 'type', size: 150, grow: true, loading: 'badge' },
    { id: 'size', size: 110, grow: true, loading: 'text' },
    { id: 'access', size: 170, grow: true, loading: 'badge' },
    { id: 'createdBy', size: 190, grow: true, loading: 'avatar' },
    { id: 'createdAt', size: 140, grow: true, loading: 'text' },
  ],
  sorts: documentsSorts,
  filters: {
    type: { options: documentsTypes, multiple: true, icon: 'type' },
    creator: { options: 'people', icon: 'creator' },
  },
  groupings: {
    pinned: { field: 'pinned', options: 'pinnedGroups' },
    type: { field: 'type', options: documentsTypes },
  },
  actions: {
    open: {
      on: 'selection',
      max: 1,
      icon: 'open',
      when: { settled: true },
    },
    rename: {
      on: 'selection',
      max: 1,
      icon: 'rename',
      when: { settled: true, canEdit: true },
    },
    download: {
      on: 'selection',
      icon: 'download',
      when: { file: true, settled: true },
    },
    pin: {
      on: 'selection',
      icon: 'pin',
      when: { settled: true, pinned: false },
    },
    unpin: {
      on: 'selection',
      icon: 'unpin',
      when: { settled: true, pinned: true },
    },
    share: { on: 'selection', icon: 'share', when: { settled: true } },
    delete: {
      on: 'selection',
      icon: 'delete',
      tone: 'destructive',
      when: { uploading: false, canDelete: true },
    },
  },
  events: { upload: collectionType<readonly File[]>() },
  pagination: true,
  pageSizes: [12, 24, 48],
  selection: true,
  savePreference: true,
  defaults: {
    pageSize: 12,
    sort: { id: 'newest', direction: 'desc' },
  },
  labels: {
    columns: columnLabels,
    sorts: {
      newest: 'Mais recentes',
      name: 'Nome',
      oldest: 'Mais antigos',
    },
    filters: { type: 'Tipo', creator: 'Criado por' },
    options: { type: typeLabels },
    anyValue: { creator: 'Todas' },
    groupings: { pinned: 'Fixados', type: 'Tipo' },
    actions: {
      open: 'Abrir',
      rename: 'Renomear',
      download: 'Baixar',
      pin: 'Fixar',
      unpin: 'Desafixar',
      share: 'Visibilidade',
      delete: 'Excluir',
    },
    views: {
      all: 'Todos',
      notes: 'Notas',
      documents: 'Documentos',
      links: 'Weblinks',
      media: 'Mídia',
    },
  },
  texts: {
    access: {
      private: 'Privado',
      public: 'Público',
      shared: 'Compartilhado',
    },
    createOptions: {
      link: 'Weblink',
      note: 'Nota',
      page: 'Documento',
    },
    empty: 'Nenhuma nota, documento ou mídia por aqui.',
    emptyFiltered: 'Nenhum item com esses filtros.',
    errorTitle: 'Não foi possível listar os documentos',
    loading: 'Carregando documentos',
    noCreator: 'Sem autor',
    noDate: '—',
    noSize: '—',
    openRecord: 'Abrir {label}',
    pagination: 'Paginação de documentos',
    pinned: 'Fixado',
    pinnedGroups: {
      pinned: 'Fixados',
      recent: 'Recentes',
    },
    savedViews: {
      create: 'Salvar visão atual…',
      savedViews: 'Minhas visões',
    },
    selectAll: 'Selecionar todos os documentos',
    selectionActions: 'Ações dos documentos selecionados',
    title: 'Documentos',
    toolbar: 'Controles de documentos',
    unpinRecord: 'Desafixar {label}',
    upload: 'Enviar arquivo',
    uploadFailed: 'O arquivo não foi enviado',
    uploadProgress: 'Envio de {label}',
    uploading: 'Enviando… {progress}%',
    viewCount: {
      one: '{label}, {count} item',
      other: '{label}, {count} itens',
    },
    viewList: 'Visões',
  },
})
