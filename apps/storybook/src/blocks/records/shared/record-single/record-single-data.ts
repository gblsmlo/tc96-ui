import { avatarUrl } from '../../../../test-utils/avatar-url.ts'

export const now = new Date('2026-11-18T14:00:00.000Z')

export const marina = {
  id: 'marina',
  imageUrl: avatarUrl('Marina Costa'),
  kind: 'person',
  label: 'Marina Costa',
} as const

export const bruno = {
  id: 'bruno',
  imageUrl: avatarUrl('Bruno Lima'),
  kind: 'person',
  label: 'Bruno Lima',
} as const

export const people = [
  { id: 'marina', label: 'Marina Costa' },
  { id: 'bruno', label: 'Bruno Lima' },
]

export const viewer = {
  id: marina.id,
  imageUrl: marina.imageUrl,
  name: marina.label,
}

export const owners = [
  { imageUrl: marina.imageUrl, label: marina.label, value: marina.id },
  { imageUrl: bruno.imageUrl, label: bruno.label, value: bruno.id },
]

/** Who created the record, in the `record` group of every page. */
export const recordGroupOptions = { record: { createdBy: owners } }

export const options = (values: readonly string[]) =>
  values.map((value) => ({ label: value, value }))

export const money = {
  open: 595000,
  overdue: { label: 'R$ 850,00', status: 'error', text: 'há 8 dias' },
  received: 255000,
  successFee: 852000,
} as const

export const overdueAttention = {
  actions: [
    { icon: 'amount', id: 'open', label: 'Ver parcela' },
    { icon: 'answered', id: 'pay', label: 'Registrar pagamento' },
    { icon: 'email', id: 'charge', label: 'Enviar cobrança' },
  ],
  icon: 'overdue',
  id: 'money',
  title: 'Parcela 4 de 10 vencida há 8 dias',
  tone: 'danger',
} as const
