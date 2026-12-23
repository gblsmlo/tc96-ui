import {
  defineRecordDialog,
  ptBRPropertyLabels,
  RecordDialogForm,
} from '@tc96/ui/web'
import type { AccountDetails } from '../../api/accounts.ts'
import type { Account, AccountType } from '../../domain/types.ts'
import { accountTypeLabels } from '../../vocabulary.ts'

export const accountTypes: readonly AccountType[] = [
  'checking',
  'savings',
  'cash',
  'investment',
]

const accountSchema = defineRecordDialog({
  defaults: ['type', 'institution', 'openingBalanceCents'],
  headline: {
    title: {
      label: 'Nome da conta',
      placeholder: 'Nome da conta',
      required: true,
    },
  },
  key: 'account',
  properties: [
    {
      id: 'type',
      kind: 'select',
      label: 'Tipo',
      options: accountTypes.map((type) => ({
        label: accountTypeLabels[type],
        value: type,
      })),
      required: true,
    },
    {
      id: 'institution',
      kind: 'text',
      label: 'Instituição',
      placeholder: 'Opcional',
    },
    {
      allowNegative: true,
      id: 'openingBalanceCents',
      kind: 'money',
      label: 'Saldo inicial',
    },
  ],
  texts: {
    cancel: 'Cancelar',
    close: 'Fechar',
    emptyValue: 'Sem {property}',
    issues: {
      invalid: 'Informe um número válido.',
      required: 'Preencha este campo.',
    },
    saveFailed: 'Não foi possível salvar a conta. Tente de novo.',
    submit: 'Criar conta',
    submitting: 'Salvando…',
    title: 'Nova conta',
    titleRequired: 'Informe o nome da conta.',
  },
})

interface AccountDialogProps {
  /** The account being edited; without it, the dialog creates one. */
  account?: Account
  onOpenChange: (open: boolean) => void
  onSave: (details: AccountDetails) => Promise<unknown>
  open: boolean
}

export function AccountDialog({
  account,
  onOpenChange,
  onSave,
  open,
}: Readonly<AccountDialogProps>) {
  return (
    <RecordDialogForm
      defaultValues={
        account
          ? {
              institution: account.institution,
              openingBalanceCents: account.openingBalanceCents,
              title: account.name,
              type: account.type,
            }
          : { type: 'checking' }
      }
      displayLabels={ptBRPropertyLabels}
      layout="row"
      locale="pt-BR"
      onCreate={async (values) => {
        await onSave({
          institution: values.institution ?? null,
          name: values.title,
          openingBalanceCents: values.openingBalanceCents ?? 0,
          type: values.type as AccountType,
        })
      }}
      onOpenChange={onOpenChange}
      open={open}
      schema={accountSchema}
      texts={account ? { submit: 'Salvar', title: 'Editar conta' } : undefined}
    />
  )
}
