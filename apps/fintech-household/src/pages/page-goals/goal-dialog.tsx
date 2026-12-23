import {
  defineRecordDialog,
  ptBRPropertyLabels,
  RecordDialogForm,
} from '@tc96/ui/web'
import type { GoalDetails } from '../../api/goals.ts'
import { sameDayNextMonth } from '../../domain/days.ts'
import type { Day, Goal } from '../../domain/types.ts'

const goalSchema = defineRecordDialog({
  defaults: ['targetCents', 'dueOn'],
  headline: {
    title: {
      label: 'Nome da meta',
      placeholder: 'Nome da meta',
      required: true,
    },
  },
  key: 'goal',
  properties: [
    {
      id: 'targetCents',
      kind: 'money',
      label: 'Valor alvo',
      min: 1,
      required: true,
    },
    {
      allowClear: false,
      calendarDay: true,
      id: 'dueOn',
      kind: 'date',
      label: 'Prazo',
      required: true,
    },
  ],
  texts: {
    cancel: 'Cancelar',
    close: 'Fechar',
    emptyValue: 'Sem {property}',
    issues: {
      invalid: 'Informe um valor válido.',
      range: 'Informe um valor maior que zero.',
      required: 'Preencha este campo.',
    },
    saveFailed: 'Não foi possível salvar a meta. Tente de novo.',
    submit: 'Criar meta',
    submitting: 'Salvando…',
    title: 'Nova meta',
    titleRequired: 'Informe o nome da meta.',
  },
})

interface GoalDialogProps {
  /** The goal being edited; without it, the dialog creates one. */
  goal?: Goal
  onClose: () => void
  onSave: (details: GoalDetails) => Promise<unknown>
  today: Day
}

export function GoalDialog({
  goal,
  onClose,
  onSave,
  today,
}: Readonly<GoalDialogProps>) {
  return (
    <RecordDialogForm
      defaultValues={
        goal
          ? {
              dueOn: goal.dueOn,
              targetCents: goal.targetCents,
              title: goal.name,
            }
          : { dueOn: sameDayNextMonth(today, 12) }
      }
      displayLabels={ptBRPropertyLabels}
      layout="row"
      locale="pt-BR"
      onCreate={async (values) => {
        // The dialog only submits once every required value is filled.
        await onSave({
          dueOn: values.dueOn ?? '',
          name: values.title,
          targetCents: values.targetCents ?? 0,
        })
      }}
      onOpenChange={(open) => {
        if (!open) onClose()
      }}
      open
      schema={goalSchema}
      texts={goal ? { submit: 'Salvar', title: 'Editar meta' } : undefined}
      timeZone="America/Sao_Paulo"
      today={today}
    />
  )
}
