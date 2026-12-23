import type { PersonPropertyOption } from '@tc96/patterns'
import { avatarUrl } from '../../../../test-utils/avatar-url.ts'

export type ExamplePerson = 'ana' | 'gabriel' | 'marina'

export const personOptions: PersonPropertyOption<ExamplePerson>[] = [
  {
    fallback: 'AM',
    label: 'Ana Martins',
    supportingLabel: 'Operações',
    value: 'ana',
  },
  {
    fallback: 'GM',
    label: 'Gabriel Melo',
    supportingLabel: 'Dono',
    value: 'gabriel',
  },
  {
    fallback: 'MS',
    label: 'Marina Souza',
    supportingLabel: 'Vendas',
    value: 'marina',
  },
]

export const lawFirmOptions: PersonPropertyOption[] = [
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
]
