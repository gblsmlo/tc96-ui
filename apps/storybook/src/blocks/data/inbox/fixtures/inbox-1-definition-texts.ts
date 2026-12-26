import { inbox1Definition } from '@tc96/blocks/data/inbox/inbox-1/inbox-1-definition'
import { toPtBr } from '../../../../config/translate.ts'

export const inbox1DefinitionPtBr = toPtBr(inbox1Definition, {
  'Due date': 'Vencimento',
  Open: 'Abrir',
  Received: 'Recebida',
  Unread: 'Não lidas',
  'labels.anyValue.read': 'Todas',
  'texts.selectedCount.other': '{count} selecionadas',
  'texts.viewCount.other': '{label}, {count} não lidas',
})
