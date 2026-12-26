import { defaultRecordDialogFinance8Labels } from '@tc96/blocks/records/record-dialog-finance/record-dialog-finance-8/labels'
import { toPtBr } from '../../../../config/translate.ts'

export const recordDialogFinance8PtBr = {
  labels: toPtBr(defaultRecordDialogFinance8Labels, {
    'How much was it?': 'Quanto foi?',
    Cancel: 'Cancelar',
    'What was it for?': 'Com o quê?',
    Close: 'Fechar',
    'Could not save the expense.': 'Não foi possível salvar o gasto.',
    '{amount} still free': 'Ainda sobram {amount}',
    '{amount} above what is free': 'Passa {amount} do que está livre',
    'Save expense': 'Salvar gasto',
    'Saving…': 'Salvando…',
    'New expense': 'Anotar gasto',
    Mine: 'Meu',
    'The house': 'Da casa',
    'Whose is it?': 'De quem é?',
    '{name} pays {amount}': '{name} paga {amount}',
  }),
}
