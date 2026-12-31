import type { RecordDialogDocumentLabels } from '@tc96/blocks/records/shared/record-dialog/document-labels'
import type { RecordDialogNoteLabels } from '@tc96/blocks/records/shared/record-dialog/note-labels'
import type { RecordDialogWeblinkLabels } from '@tc96/blocks/records/shared/record-dialog/weblink-labels'
import type { TextTree } from '@tc96/core/texts'
import { vocabulary } from '../../vocabulary'

export const recordDialogDocuments1Texts = {
  headline: {
    title: {
      label: 'Título da nota',
      placeholder: 'Nota sem título',
    },
  },
  properties: {
    status: {
      label: vocabulary.property.status,
      options: {
        backlog: {
          label: vocabulary.status.backlog,
        },
        todo: {
          label: vocabulary.status.todo,
        },
        'in-progress': {
          label: vocabulary.status['in-progress'],
        },
        done: {
          label: vocabulary.status.done,
        },
        canceled: {
          label: vocabulary.status.canceled,
        },
      },
    },
    priority: {
      label: vocabulary.property.priority,
      options: {
        urgent: {
          label: vocabulary.priority.urgent,
        },
        high: {
          label: vocabulary.priority.high,
        },
        medium: {
          label: vocabulary.priority.medium,
        },
        low: {
          label: vocabulary.priority.low,
        },
      },
    },
    responsible: {
      label: vocabulary.property.owner,
    },
  },
  texts: {
    titleAncestor: 'Notas',
    discardCancel: 'Continuar editando',
    discardConfirm: 'Descartar',
    discardDescription: 'O que você escreveu será perdido.',
    discardTitle: 'Descartar a nota?',
    cancel: 'Cancelar',
    close: 'Fechar',
    emptyValue: 'Sem {property}',
    moreProperties: 'Mais propriedades',
    saveFailed: 'Não foi possível salvar a nota.',
    submit: 'Criar nota',
    submitting: 'Salvando',
    title: 'Nova nota',
    titleRequired: 'Dê um título à nota.',
  },
} satisfies TextTree

export const recordDialogDocuments2Texts = {
  headline: {
    title: {
      label: 'Título do documento',
      placeholder: 'Sem título',
    },
  },
  texts: {
    titleAncestor: 'Documentos',
    discardCancel: 'Continuar editando',
    discardConfirm: 'Descartar',
    discardDescription: 'O que você escreveu será perdido.',
    discardTitle: 'Descartar o documento?',
    cancel: 'Cancelar',
    close: 'Fechar',
    emptyValue: 'Sem {property}',
    saveFailed: 'Não foi possível salvar o documento.',
    submit: 'Criar documento',
    submitting: 'Salvando',
    title: 'Novo documento',
  },
} satisfies TextTree

export const recordDialogDocuments3Texts = {
  texts: {
    titleAncestor: 'Documentos',
    discardCancel: 'Continuar editando',
    discardConfirm: 'Descartar',
    discardDescription: 'O que você escreveu será perdido.',
    discardTitle: 'Descartar o weblink?',
    cancel: 'Cancelar',
    close: 'Fechar',
    emptyValue: 'Sem {property}',
    description: 'Cole o endereço de uma página para guardá-la nos documentos.',
    saveFailed: 'Não foi possível salvar o weblink.',
    submit: 'Salvar weblink',
    submitting: 'Salvando',
    title: 'Novo weblink',
  },
} satisfies TextTree

export const recordDialogDocuments1Labels: RecordDialogNoteLabels = {
  bodyLabel: 'Conteúdo da nota',
  bodyPlaceholder: 'Comece a escrever sua nota',
  copyLink: 'Copiar link',
  editSubmit: 'Salvar nota',
  editTitle: 'Editar nota',
}

export const recordDialogDocuments2Labels: RecordDialogDocumentLabels = {
  bodyLabel: 'Conteúdo do documento',
  bodyPlaceholder: 'Comece a escrever seu documento',
  copyLink: 'Copiar link',
  editSubmit: 'Salvar documento',
  editTitle: 'Editar documento',
  untitled: 'Sem título',
}

export const recordDialogDocuments3Labels: RecordDialogWeblinkLabels = {
  name: 'Nome',
  namePlaceholder: 'Nome do weblink',
  previewLoading: 'Carregando a prévia da URL',
  url: 'URL',
  urlInvalid: 'Digite uma URL válida, como https://exemplo.com.br.',
  urlPlaceholder: 'https://',
}
