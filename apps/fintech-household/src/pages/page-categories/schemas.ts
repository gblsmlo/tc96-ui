import { defineRecordDialog } from '@tc96/ui/web'
import { categoryDirectionLabels } from '../../vocabulary.ts'

const headline = {
  title: { label: 'Nome', placeholder: 'Nome', required: true },
} as const

const texts = {
  cancel: 'Cancelar',
  close: 'Fechar',
  emptyValue: 'Sem {property}',
  submit: 'Salvar',
  submitting: 'Salvando',
  titleRequired: 'Informe um nome.',
} as const

export const newCategorySchema = defineRecordDialog({
  defaults: ['direction'],
  headline,
  key: 'new-category',
  properties: [
    {
      allowEmpty: false,
      id: 'direction',
      kind: 'select',
      label: 'Tipo',
      options: [
        { label: categoryDirectionLabels.expense, value: 'expense' },
        { label: categoryDirectionLabels.income, value: 'income' },
      ],
    },
  ],
  texts: { ...texts, submit: 'Criar categoria', title: 'Nova categoria' },
})

export const categoryNameSchema = defineRecordDialog({
  defaults: [],
  headline,
  key: 'category-name',
  properties: [],
  texts: { ...texts, title: 'Editar categoria' },
})
