import { recordDialogFinance8Schema } from '@tc96/blocks/records/record-dialog'
import { defaultRecordDialogFinance8Labels } from '@tc96/blocks/records/record-dialog-finance/record-dialog-finance-8/labels'
import { toPtBr } from '../../../../config/translate.ts'

export const recordDialogFinance8PtBr = {
  labels: toPtBr(defaultRecordDialogFinance8Labels, {
    '{amount} above what is free': 'Passa {amount} do que está livre',
    '{amount} still free': 'Ainda sobram {amount}',
    '{name} pays {amount}': '{name} paga {amount}',
  }),
  schema: toPtBr(recordDialogFinance8Schema, {
    'Could not save the expense.': 'Não foi possível salvar o gasto.',
    'How much was it?': 'Quanto foi?',
    Mine: 'Meu',
    'New expense': 'Anotar gasto',
    'Save expense': 'Salvar gasto',
    'The house': 'Da casa',
    'What was it for?': 'Com o quê?',
    'Whose is it?': 'De quem é?',
  }),
}
