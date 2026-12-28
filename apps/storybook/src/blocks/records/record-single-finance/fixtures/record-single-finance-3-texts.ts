import { recordSingleFinance3Schemas } from '@tc96/blocks/records/record-single-finance/record-single-finance-3'
import { toPtBr } from '../../../../config/translate.ts'
import { financeTexts } from './finance-record-data.ts'

export const recordSingleFinance3SchemasPtBr = toPtBr(
  recordSingleFinance3Schemas,
  {
    ...financeTexts,
    Bank: 'Banco',
    Beneficiary: 'Beneficiário',
    'Loading movements': 'Carregando movimentações',
    'Money received': 'Valor recebido',
    Movements: 'Movimentações',
    'New movement': 'Nova movimentação',
    'No beneficiary': 'Sem beneficiário',
    'No movements yet': 'Nenhuma movimentação ainda',
    'No bank': 'Sem banco',
    'No Pix key': 'Sem chave Pix',
    'Payout to client': 'Repasse à cliente',
    'Pix key': 'Chave Pix',
  },
)
