import type { RecordGroupActivityLabels } from '@tc96/blocks/records/shared/record-group/record-group-activity-labels'
import type {
  RecordSingleHeadingLabels,
  RecordSingleLabels,
} from '@tc96/blocks/records/shared/record-single/types'

export const recordActivityLabels: RecordGroupActivityLabels = {
  comment: 'Comentário',
  commentError:
    'Não foi possível enviar. O texto continua aqui: tente novamente.',
  commentPlaceholder: 'Comente ou mencione com @',
  commentSubmit: 'Comentar',
  loadMore: 'Ver mais',
  mention: 'Mencionar pessoa',
  replyPlaceholder: 'Escreva uma resposta',
  replyTo: (name) => `Responder a ${name}`,
}

export const recordSingleLabels: RecordSingleLabels = {
  ...recordActivityLabels,
  attention: 'Agora',
  attentionCount: (count) =>
    `${count} ${count === 1 ? 'pendência' : 'pendências'}`,
  errorDescription: 'Tente de novo em instantes.',
  errorTitle: 'Não foi possível carregar o registro',
  loading: 'Carregando registro',
  notes: 'Anotações',
  notesPlaceholder:
    "Escreva sobre este registro, ou digite '/' para ver os blocos",
  properties: 'Propriedades',
  retry: 'Tentar novamente',
  viewAll: 'Ver tudo',
}

export const recordSingleHeadingLabels: RecordSingleHeadingLabels = {
  ...recordSingleLabels,
  moreActions: 'Mais ações',
}
