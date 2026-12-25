import type { RecordSummary1Fact } from '@tc96/blocks/records/record-summary/record-summary-1'
import { propertyLabels } from '../../../../vocabulary/pt-br/vocabulary.ts'

export const facts: RecordSummary1Fact[] = [
  { id: 'owner', label: propertyLabels.owner, value: 'Marina Costa' },
  {
    accent: { badge: { label: 'Em andamento', tone: 'info' }, kind: 'badge' },
    id: 'status',
    label: propertyLabels.status,
    value: 'Implantação',
  },
  {
    accent: {
      kind: 'people',
      people: [
        { id: 'ana', label: 'Ana Souza' },
        { id: 'bruno', label: 'Bruno Lima' },
        { id: 'carla', label: 'Carla Dias' },
        { id: 'diego', label: 'Diego Reis' },
      ],
    },
    id: 'team',
    label: 'Equipe',
    value: '4 pessoas',
  },
  {
    id: 'deadline',
    label: propertyLabels.dueDate,
    value: '30 de janeiro de 2027',
  },
]
