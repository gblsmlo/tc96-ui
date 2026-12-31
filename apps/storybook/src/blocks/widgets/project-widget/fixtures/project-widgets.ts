import { CircleIcon, WarningCircleIcon } from '@phosphor-icons/react'
import type { PropertyTone } from '@tc96/core/property-tone'
import type { StatusType } from '@tc96/patterns'
import { statusAppearance } from '@tc96/primitives/lib/vocabulary'

export const projectUpdate = {
  author: { initials: 'CD', name: 'Camila Duarte' },
  decision: 'Lançar sem login por biometria ou esperar a loja aprovar?',
  posted: 'há 2 dias',
  signal: '3 tarefas bloqueadas e 12 dias de atraso previsto',
  text: 'O fluxo de pedidos entrou em teste com 20 clientes. Falta o login por biometria, que depende da aprovação da loja.',
}

export const milestoneStates = {
  'at-risk': { badge: 'warning', icon: WarningCircleIcon, tone: 'warning' },
  blocked: { badge: 'error', ...statusAppearance.blocked },
  done: { badge: undefined, ...statusAppearance.done },
  'on-track': { badge: undefined, icon: CircleIcon, tone: 'neutral' },
} satisfies Record<
  string,
  { badge: StatusType | undefined; icon: unknown; tone: PropertyTone }
>

export const milestones: {
  blocker?: { days: number; initials: string; owner: string; reason: string }
  date: string
  id: string
  label: string
  state: keyof typeof milestoneStates
}[] = [
  {
    date: '18 de dez. · 6 de 6 condições cumpridas',
    id: 'pilot',
    label: 'Teste com 20 clientes',
    state: 'done',
  },
  {
    blocker: {
      days: 9,
      initials: 'OR',
      owner: 'Otávio Reis',
      reason: 'A loja pediu uma nova política de privacidade.',
    },
    date: '8 de jan. · 2 de 5 condições cumpridas',
    id: 'store',
    label: 'Aprovação na loja',
    state: 'blocked',
  },
  {
    date: '25 de jan. · 1 de 4 condições cumpridas',
    id: 'launch',
    label: 'Lançamento para todos',
    state: 'at-risk',
  },
  {
    date: '15 de fev.',
    id: 'review',
    label: 'Revisão com os clientes',
    state: 'on-track',
  },
]
