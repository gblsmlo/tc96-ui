import type { TextTree } from '@tc96/core/texts'
import { vocabulary } from '../../vocabulary'

export const documents1Texts = {
  labels: {
    columns: {
      access: vocabulary.property.visibility,
      createdAt: vocabulary.property.createdAt,
      createdBy: 'Criado por',
      name: 'Nome',
      size: 'Tamanho',
    },
    sorts: {
      newest: 'Mais recentes',
      name: 'Nome',
      oldest: 'Mais antigos',
    },
    filters: {
      type: vocabulary.property.type,
      creator: 'Criado por',
    },
    options: {
      type: {
        audio: 'Áudio',
        document: 'Documento',
        image: 'Imagem',
        link: 'Weblink',
        note: 'Nota',
        video: 'Vídeo',
      },
    },
    anyValue: {
      creator: 'Todas',
    },
    groupings: {
      pinned: 'Fixados',
      type: vocabulary.property.type,
    },
    actions: {
      open: 'Abrir',
      rename: 'Renomear',
      download: 'Baixar',
      share: vocabulary.property.visibility,
      delete: 'Excluir',
    },
    views: {
      all: 'Todos',
      notes: vocabulary.property.notes,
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
} satisfies TextTree

export const documents2Texts = {
  labels: {
    columns: {
      access: vocabulary.property.visibility,
      createdAt: vocabulary.property.createdAt,
      createdBy: 'Criado por',
      name: 'Nome',
      size: 'Tamanho',
      type: vocabulary.property.type,
    },
    sorts: {
      newest: 'Mais recentes',
      name: 'Nome',
      oldest: 'Mais antigos',
    },
    filters: {
      type: vocabulary.property.type,
      creator: 'Criado por',
    },
    options: {
      type: {
        audio: 'Áudio',
        document: 'Documento',
        image: 'Imagem',
        link: 'Weblink',
        note: 'Nota',
        video: 'Vídeo',
      },
    },
    anyValue: {
      creator: 'Todas',
    },
    groupings: {
      pinned: 'Fixados',
      type: vocabulary.property.type,
    },
    actions: {
      open: 'Abrir',
      rename: 'Renomear',
      download: 'Baixar',
      share: vocabulary.property.visibility,
      delete: 'Excluir',
    },
    views: {
      all: 'Todos',
      notes: vocabulary.property.notes,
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
} satisfies TextTree
