import {
  type RecordSingleFinance1Labels,
  recordSingleFinance1Schemas,
} from '@tc96/blocks/records/record-single-finance/record-single-finance-1'
import { toPtBr } from '../../../../config/translate.ts'
import { financeLabels, financeTexts } from './finance-record-data.ts'

export const recordSingleFinance1SchemasPtBr = toPtBr(
  recordSingleFinance1Schemas,
  {
    ...financeTexts,
    'Charge and contract': 'Cobrança e contrato',
    Collect: 'Cobrar',
    'Expected fees': 'Honorários esperados',
    'Loading expected fees': 'Carregando honorários esperados',
    'Nothing expected': 'Nenhum honorário esperado',
    'Failed on': 'Falhou em',
    'Loading charge': 'Carregando cobrança',
    'Reverse payment': 'Estornar pagamento',
    'Send receipt': 'Enviar recibo',
    'No installments': 'Nenhuma parcela',
    'Amount paid': 'Valor pago',
    Difference: 'Diferença',
    Discount: 'Desconto',
    'No discount': 'Sem desconto',
    'Discount reason': 'Motivo do desconto',
  },
)

export const recordSingleFinance1Labels: RecordSingleFinance1Labels = {
  ...financeLabels,
  title: 'Título',
}
