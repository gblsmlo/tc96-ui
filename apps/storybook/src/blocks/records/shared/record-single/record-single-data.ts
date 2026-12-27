export const now = new Date('2026-11-18T14:00:00.000Z')

export const marina = {
  id: 'marina',
  kind: 'person',
  label: 'Marina Costa',
} as const

export const bruno = {
  id: 'bruno',
  kind: 'person',
  label: 'Bruno Lima',
} as const

export const people = [
  { id: 'marina', label: 'Marina Costa' },
  { id: 'bruno', label: 'Bruno Lima' },
]

export const viewer = { id: 'marina', name: 'Marina Costa' }

export const owners = [
  { fallback: 'MC', label: 'Marina Costa', value: 'marina' },
  { fallback: 'BL', label: 'Bruno Lima', value: 'bruno' },
]

export const options = (values: readonly string[]) =>
  values.map((value) => ({ label: value, value }))

export const fees = {
  open: { value: 'R$ 5.950,00' },
  overdue: { value: 'R$ 850,00' },
  received: { progress: 0.3, value: 'R$ 2.550,00' },
  successFee: { value: 'R$ 8.520,00' },
}

export const money = {
  open: 595000,
  overdue: { label: 'R$ 850,00', status: 'error', text: 'há 8 dias' },
  received: 255000,
  successFee: 852000,
} as const

export const installments = [
  '08/09/2026',
  '10/09/2026',
  '10/10/2026',
  '10/11/2026',
  '10/12/2026',
  '10/01/2027',
  '10/02/2027',
  '10/03/2027',
  '10/04/2027',
  '10/05/2027',
].map((day, index) => ({
  badge:
    index === 3 ? ({ label: 'Vencida', status: 'error' } as const) : undefined,
  id: `installment-${index + 1}`,
  section: index < 3 ? 'paid' : 'open',
  text: `${day} · R$ 850,00`,
  title: `Parcela ${index + 1} de 10`,
}))

export const overdueAlert = { label: '1 vencida', tone: 'danger' } as const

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
