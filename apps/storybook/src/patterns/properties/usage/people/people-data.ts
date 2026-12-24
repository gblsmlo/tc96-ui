import type { PersonPropertyOption } from '@tc96/patterns'

export const peopleOptions: PersonPropertyOption[] = [
  { label: 'Bruno Lima', supportingLabel: 'Vendas', value: 'person-1' },
  { label: 'Ana Souza', supportingLabel: 'Operações', value: 'person-2' },
  { label: 'Carla Dias', supportingLabel: 'Jurídico', value: 'person-3' },
]

export const peopleOptionLabels = Object.fromEntries(
  peopleOptions.map((option) => [option.value, option.label]),
)
