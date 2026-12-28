import { recordSingleFinance2Schemas } from '@tc96/blocks/records/record-single-finance/record-single-finance-2'
import { toPtBr } from '../../../../config/translate.ts'
import { financeTexts } from './finance-record-data.ts'

export const recordSingleFinance2SchemasPtBr = toPtBr(
  recordSingleFinance2Schemas,
  {
    ...financeTexts,
    'activity.connectorStates.0.label': 'Falhou',
    'activity.connectorStates.1.label': 'Confirmado',
    Authorization: 'Autorização',
    'Available on': 'Disponível em',
    'Loading transaction': 'Carregando transação',
    'No transaction data': 'Sem dados da transação',
    'Payment provider': 'Meio de pagamento',
    'Provider events': 'Eventos do pagamento',
    'Refunded on': 'Estornado em',
    Transaction: 'Transação',
  },
)
