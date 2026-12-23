import type { PersonPropertyOption } from '@tc96/patterns'
import { avatarUrl } from '../../../../test-utils/avatar-url.ts'

export const peopleOptions: PersonPropertyOption[] = [
  { label: 'Bruno Lima', supportingLabel: 'Vendas', value: 'person-1' },
  { label: 'Ana Souza', supportingLabel: 'Operações', value: 'person-2' },
  { label: 'Carla Dias', supportingLabel: 'Jurídico', value: 'person-3' },
]

export const peopleOptionLabels = Object.fromEntries(
  peopleOptions.map((option) => [option.value, option.label]),
)

export const teamOptions: PersonPropertyOption[] = [
  {
    imageUrl: avatarUrl('Marina Rocha'),
    label: 'Marina Rocha',
    supportingLabel: 'Advogada',
    value: 'marina',
  },
  {
    imageUrl: avatarUrl('Tiago Fernandes'),
    label: 'Tiago Fernandes',
    supportingLabel: 'Estagiário',
    value: 'tiago',
  },
  { label: 'Paula Nunes', supportingLabel: 'Sócia', value: 'paula' },
  { label: 'Rafael Costa', supportingLabel: 'Financeiro', value: 'rafael' },
]
