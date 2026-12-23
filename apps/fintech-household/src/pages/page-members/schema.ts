import { defineRecordDialog } from '@tc96/ui/web'
import type { Invite } from '../../domain/types.ts'
import { roleLabels } from '../../vocabulary.ts'

export const roleOptions = (['member', 'viewer'] as const).map((value) => ({
  label: roleLabels[value],
  value: value satisfies Invite['role'],
}))

export const inviteSchema = defineRecordDialog({
  defaults: ['role'],
  headline: {
    title: { label: 'E-mail', placeholder: 'E-mail', required: true },
  },
  key: 'invite',
  properties: [
    {
      allowEmpty: false,
      id: 'role',
      kind: 'select',
      label: 'Papel',
      options: roleOptions,
    },
  ],
  texts: {
    cancel: 'Cancelar',
    close: 'Fechar',
    emptyValue: 'Sem {property}',
    description: 'O convite vale por 7 dias.',
    submit: 'Criar convite',
    submitting: 'Criando',
    title: 'Convidar pessoa',
    titleRequired: 'Informe o e-mail.',
  },
})
