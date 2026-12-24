import type { PropertyOption } from '@tc96/patterns'

export const tagOptions: PropertyOption[] = [
  { label: 'Documentos', value: 'documents' },
  { label: 'Retorno', value: 'return' },
  { label: 'Urgente', value: 'urgent' },
  { label: 'Contrato', value: 'contract' },
]

export const tagOptionLabels = Object.fromEntries(
  tagOptions.map((option) => [option.value, option.label]),
)
