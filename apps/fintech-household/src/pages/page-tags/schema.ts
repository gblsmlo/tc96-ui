import { defineRecordDialog } from '@tc96/ui/web'

export const defaultTagColor = 'bg-sky-700 dark:bg-sky-500'

export const tagColors: readonly { label: string; value: string }[] = [
  { label: 'Azul', value: defaultTagColor },
  { label: 'Verde', value: 'bg-emerald-700 dark:bg-emerald-500' },
  { label: 'Violeta', value: 'bg-violet-700 dark:bg-violet-500' },
  { label: 'Âmbar', value: 'bg-amber-700 dark:bg-amber-500' },
  { label: 'Vermelho', value: 'bg-red-700 dark:bg-red-500' },
]

export const tagSchema = defineRecordDialog({
  defaults: ['colorClassName'],
  headline: {
    title: { label: 'Nome', placeholder: 'Nome', required: true },
  },
  key: 'tag',
  properties: [
    {
      allowEmpty: false,
      id: 'colorClassName',
      kind: 'select',
      label: 'Cor',
      options: tagColors,
    },
  ],
  texts: {
    cancel: 'Cancelar',
    close: 'Fechar',
    emptyValue: 'Sem {property}',
    submit: 'Salvar',
    submitting: 'Salvando',
    title: 'Editar tag',
    titleRequired: 'Informe um nome.',
  },
})
