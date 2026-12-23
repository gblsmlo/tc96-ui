import type {
  NotificationChannel,
  NotificationEvent,
} from '../../domain/types.ts'

export const channels: { id: NotificationChannel; name: string }[] = [
  { id: 'app', name: 'App' },
  { id: 'email', name: 'E-mail' },
  { id: 'push', name: 'Celular' },
]

const event = (id: NotificationEvent, name: string, description: string) => ({
  description,
  id,
  name,
})

export const categories = [
  {
    events: [
      event('invoice_closed', 'Fatura fechada', 'A fatura já pode ser paga'),
      event('invoice_due', 'Fatura perto do vencimento', 'Falta pouco'),
      event('bill_due', 'Conta a pagar', 'Uma conta prevista vence'),
    ],
    id: 'bills',
    name: 'Faturas e contas',
  },
  {
    events: [
      event('budget_warning', 'Orçamento perto do limite', 'A partir de 80%'),
      event('budget_over', 'Orçamento estourado', 'Acima de 100%'),
      event('goal_reached', 'Meta alcançada', 'O valor planejado foi juntado'),
    ],
    id: 'budget',
    name: 'Orçamento e metas',
  },
  {
    events: [
      event('invite_accepted', 'Convite aceito', 'Alguém entrou na família'),
      event('month_ready', 'Mês pronto para fechar', 'O mês terminou'),
    ],
    id: 'family',
    name: 'Família e mês',
  },
]
