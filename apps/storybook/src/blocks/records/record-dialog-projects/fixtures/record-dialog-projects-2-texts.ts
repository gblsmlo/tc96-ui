import { recordDialogProjects2Schema } from '@tc96/blocks/records/record-dialog-projects/record-dialog-projects-2'
import { defaultRecordDialogProjects2Labels } from '@tc96/blocks/records/record-dialog-projects/record-dialog-projects-2/labels'
import { toPtBr } from '../../../../config/translate.ts'

export const recordDialogProjects2PtBr = {
  labels: toPtBr(defaultRecordDialogProjects2Labels, {
    'Choose a date other than the one of the plan.':
      'Escolha uma data diferente da que está no plano.',
    'What changes': 'O que muda',
    'Moves together': 'Muda junto',
    'The date already moved {count} time': 'A data já mudou {count} vez',
    'The date already moved {count} times': 'A data já mudou {count} vezes',
    'Today the plan says {date}': 'Hoje o plano diz {date}',
    '{count} day earlier': '{count} dia antes',
    '{count} day later': '{count} dia depois',
    '{count} days earlier': '{count} dias antes',
    '{count} days later': '{count} dias depois',
  }),
  schema: toPtBr(recordDialogProjects2Schema, {
    'Ask for approval': 'Pedir aprovação',
    'Asking…': 'Pedindo…',
    Cancel: 'Cancelar',
    'Choose the new date': 'Escolha a nova data',
    'Choose who approves': 'Escolha quem aprova',
    Close: 'Fechar',
    'Could not ask for the new date.': 'Não foi possível pedir a nova data.',
    'Fill in this field.': 'Preencha este campo.',
    'Move the target date': 'Mudar a data de entrega',
    'New date': 'Nova data',
    Reason: 'Motivo',
    'Say why': 'Diga por quê',
    'The date only changes after the person you choose approves it.':
      'A data só muda depois que a pessoa escolhida aprovar.',
    'The request': 'O pedido',
    'Who approves': 'Quem aprova',
  }),
}
