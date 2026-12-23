import {
  defineRecordDialog,
  ptBRPropertyLabels,
  RecordDialogForm,
} from '@tc96/ui/web'
import type { NewContribution } from '../../api/goals.ts'
import type { Account, Day, Goal } from '../../domain/types.ts'

const contributionSchema = defineRecordDialog({
  defaults: ['accountId', 'personId', 'date'],
  headline: {
    title: {
      id: 'amountCents',
      kind: 'money',
      label: 'Valor',
      min: 1,
      required: true,
    },
  },
  key: 'contribution',
  properties: [
    {
      id: 'accountId',
      kind: 'select',
      label: 'Conta',
      required: true,
    },
    { id: 'personId', kind: 'select', label: 'Quem guarda', required: true },
    {
      allowClear: false,
      calendarDay: true,
      id: 'date',
      kind: 'date',
      label: 'Data',
      notAfterToday: true,
      required: true,
    },
  ],
  texts: {
    cancel: 'Cancelar',
    close: 'Fechar',
    emptyValue: 'Sem {property}',
    description:
      'O valor é marcado para a meta e continua na conta: nada é transferido.',
    issues: {
      future: 'A data não pode ser no futuro.',
      invalid: 'Informe um valor válido.',
      range: 'Informe um valor maior que zero.',
      required: 'Preencha este campo.',
    },
    saveFailed: 'Não foi possível guardar. Tente de novo.',
    submit: 'Guardar',
    submitting: 'Guardando…',
    title: 'Guardar dinheiro',
    titleRequired: 'Informe o valor.',
  },
})

interface ContributionDialogProps {
  accounts: readonly Account[]
  goal: Goal
  onClose: () => void
  onSave: (contribution: NewContribution) => Promise<unknown>
  /** Who may set money aside here. */
  people: readonly { id: string; name: string }[]
  /** The signed-in person. */
  personId: string
  today: Day
}

export function ContributionDialog({
  accounts,
  goal,
  onClose,
  onSave,
  people,
  personId,
  today,
}: Readonly<ContributionDialogProps>) {
  const usable = accounts.filter(({ archived }) => !archived)

  return (
    <RecordDialogForm
      defaultValues={{
        accountId:
          (usable.find(({ type }) => type === 'savings') ?? usable[0])?.id ??
          null,
        date: today,
        personId,
      }}
      displayLabels={ptBRPropertyLabels}
      layout="row"
      locale="pt-BR"
      onCreate={async (values) => {
        // The dialog only submits once every required value is filled.
        await onSave({
          accountId: values.accountId ?? '',
          amountCents: values.amountCents ?? 0,
          date: values.date ?? '',
          personId: values.personId ?? '',
        })
      }}
      onOpenChange={(open) => {
        if (!open) onClose()
      }}
      open
      options={{
        accountId: usable.map(({ id, name }) => ({ label: name, value: id })),
        personId: people.map(({ id, name }) => ({ label: name, value: id })),
      }}
      schema={contributionSchema}
      timeZone="America/Sao_Paulo"
      titleAncestor={goal.name}
      today={today}
    />
  )
}
