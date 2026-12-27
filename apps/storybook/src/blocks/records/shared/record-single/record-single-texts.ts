import type { RecordSingleLabels } from '@tc96/blocks/records/shared/record-single/types'
import { ptBRPropertyLabels } from '../../../../patterns/properties/properties-labels.ts'
import { recordGroupLabels } from '../../record-group/fixtures/record-group-texts.ts'
import { recordPropertiesDisplayLabels } from '../record-properties-texts.ts'

export const recordSingleLabels: RecordSingleLabels = {
  attention: 'Agora',
  attentionCount: (count) =>
    `${count} ${count === 1 ? 'pendência' : 'pendências'}`,
  comment: 'Comentário',
  commentError:
    'Não foi possível enviar. O texto continua aqui: tente novamente.',
  commentPlaceholder: 'Comente ou mencione com @',
  commentSubmit: 'Comentar',
  errorDescription: 'Tente de novo em instantes.',
  errorTitle: 'Não foi possível carregar o registro',
  loading: 'Carregando registro',
  mention: 'Mencionar pessoa',
  overview: 'Visão geral',
  properties: 'Propriedades',
  replyPlaceholder: 'Escreva uma resposta',
  replyTo: (name) => `Responder a ${name}`,
  retry: 'Tentar novamente',
  viewAll: 'Ver tudo',
  views: 'Páginas do registro',
}

export const recordSinglePtBr = {
  displayLabels: { ...ptBRPropertyLabels, ...recordPropertiesDisplayLabels },
  groupLabels: { ...recordGroupLabels, itemCheck: 'Concluir' },
  labels: recordSingleLabels,
  locale: 'pt-BR',
  timeZone: 'America/Sao_Paulo',
}

export const recordSingleSchemaTexts = {
  'activity.labels.unreadCount.one': '{count} nova',
  'activity.labels.unreadCount.other': '{count} novas',
  Paid: 'Pagas',
  USD: 'BRL',
  Upcoming: 'Próximos',
}
