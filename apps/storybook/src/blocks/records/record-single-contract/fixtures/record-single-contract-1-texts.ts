import {
  type RecordSingleContract1Labels,
  recordSingleContract1Schemas,
} from '@tc96/blocks/records/record-single'
import { toPtBr } from '../../../../config/translate.ts'
import {
  emailActivityTexts,
  recordSingleLabels,
} from '../../shared/record-single/record-single-texts.ts'

export const recordSingleContract1SchemasPtBr = toPtBr(
  recordSingleContract1Schemas,
  {
    ...emailActivityTexts,
    Associations: 'Vínculos',
    'Case or lawsuit': 'Caso ou processo',
    Costs: 'Custos',
    Expense: 'Despesa',
    Expenses: 'Despesas',
    'Loading associations': 'Carregando vínculos',
    'Loading costs': 'Carregando custos',
    'Loading fees': 'Carregando honorários',
    'New association': 'Novo vínculo',
    'New cost': 'Novo custo',
    'No associations yet': 'Nenhum vínculo ainda',
    'No billing model': 'Sem modelo',
    'No costs yet': 'Nenhum custo ainda',
    'No fees recorded': 'Nenhum honorário lançado',
    'No installments': 'Nenhuma parcela',
    'No practice area': 'Sem área',
    'No success fee': 'Sem percentual',
    'Not signed': 'Sem assinatura',
    'Open cost': 'Abrir',
    'Practice area': 'Área do Direito',
    'Record fees': 'Lançar honorários',
    Reimbursements: 'Reembolsos',
    'Reverse payment': 'Estornar pagamento',
    'Send receipt': 'Enviar recibo',
    'Signed on': 'Assinado em',
    'Success fee': 'Êxito',
  },
)

export const recordSingleContract1Labels: RecordSingleContract1Labels = {
  ...recordSingleLabels,
  moreActions: 'Mais ações',
  title: 'Título',
}
