import type { PersonPropertyOption } from '@tc96/patterns'

type ExamplePerson = 'ana' | 'gabriel' | 'marina'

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
