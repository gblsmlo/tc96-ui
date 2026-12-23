import {
  defineRecordDialog,
  ptBRPropertyLabels,
  RecordDialogForm,
} from '@tc96/ui/web'
import type { BudgetCategory, BudgetEntry } from '../../api/budget.ts'
import { formatMonth } from '../../domain/format.ts'
import type { Cents, Month } from '../../domain/types.ts'
import { categoryDirectionLabels } from '../../vocabulary.ts'

const headline = {
  title: {
    id: 'plannedCents',
    kind: 'money',
    label: 'Valor previsto',
    min: 0,
    required: true,
  },
} as const

const texts = {
  cancel: 'Cancelar',
  close: 'Fechar',
  emptyValue: 'Sem {property}',
  issues: {
    invalid: 'Informe um valor válido.',
    range: 'Informe um valor de zero ou mais.',
    required: 'Preencha este campo.',
  },
  saveFailed: 'Não foi possível salvar o orçamento. Tente de novo.',
  submit: 'Salvar',
  submitting: 'Salvando…',
  title: 'Editar previsto',
  titleRequired: 'Informe o valor previsto.',
} as const

const editSchema = defineRecordDialog({
  defaults: [],
  headline,
  key: 'budget-line',
  properties: [],
  texts,
})

const addSchema = defineRecordDialog({
  defaults: ['categoryId'],
  headline,
  key: 'new-budget-line',
  properties: [
    {
      id: 'categoryId',
      kind: 'select',
      label: 'Categoria',
      placeholder: 'Escolher categoria',
      required: true,
    },
  ],
  texts: { ...texts, submit: 'Planejar', title: 'Planejar uma categoria' },
})

/** A line being edited, or a new one, maybe with its category chosen. */
export type LineDraft = { line: BudgetEntry } | { categoryId: string | null }

interface LineDialogProps {
  available: readonly BudgetCategory[]
  draft: LineDraft
  month: Month
  onClose: () => void
  onSave: (line: {
    categoryId: string
    plannedCents: Cents
  }) => Promise<unknown>
}

export function LineDialog({
  available,
  draft,
  month,
  onClose,
  onSave,
}: Readonly<LineDialogProps>) {
  const shared = {
    displayLabels: ptBRPropertyLabels,
    layout: 'row',
    locale: 'pt-BR',
    onOpenChange: (open: boolean) => {
      if (!open) onClose()
    },
    open: true,
  } as const
  const inMonth = formatMonth(month).toLowerCase()

  if ('line' in draft) {
    const { categoryId, name, plannedCents } = draft.line
    return (
      <RecordDialogForm
        {...shared}
        defaultValues={{ plannedCents }}
        // The dialog only submits once every required value is filled.
        onCreate={async (values) => {
          await onSave({ categoryId, plannedCents: values.plannedCents ?? 0 })
        }}
        schema={editSchema}
        texts={{ description: `${name} em ${inMonth}.` }}
      />
    )
  }

  return (
    <RecordDialogForm
      {...shared}
      defaultValues={{ categoryId: draft.categoryId }}
      onCreate={async (values) => {
        await onSave({
          categoryId: values.categoryId ?? '',
          plannedCents: values.plannedCents ?? 0,
        })
      }}
      options={{
        categoryId: available.map(({ direction, id, name }) => ({
          label:
            direction === 'income'
              ? `${name} (${categoryDirectionLabels.income.toLowerCase()})`
              : name,
          value: id,
        })),
      }}
      schema={addSchema}
      texts={{ description: `Orçamento de ${inMonth}.` }}
    />
  )
}
