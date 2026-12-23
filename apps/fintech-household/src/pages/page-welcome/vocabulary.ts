import type { OrganizationKind } from '../../domain/types.ts'
import { organizationKindLabels } from '../../vocabulary.ts'

export const organizationChoices: {
  description: string
  kind: OrganizationKind
  label: string
}[] = [
  {
    description:
      'O dinheiro é só seu: um workspace separado, com contas, cartões e orçamento.',
    kind: 'solo',
    label: 'Só eu',
  },
  {
    description:
      'Um workspace Casa, dividido entre quem você convidar, e um separado para cada pessoa.',
    kind: 'family',
    label: organizationKindLabels.family,
  },
]
