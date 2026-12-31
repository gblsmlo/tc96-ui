import {
  FileTextIcon,
  HandshakeIcon,
  SparkleIcon,
  TrophyIcon,
  UserCheckIcon,
  XCircleIcon,
} from '@phosphor-icons/react'

export const funnelPhases = [
  {
    closed: false,
    id: 'aberto',
    label: 'Em aberto',
    stages: [
      {
        icon: SparkleIcon,
        id: 'novo',
        leads: 4,
        locked: false,
        name: 'Novo',
        toneClassName: 'text-amber-700 dark:text-amber-500',
      },
      {
        icon: UserCheckIcon,
        id: 'qualificacao',
        leads: 7,
        locked: false,
        name: 'Qualificação',
        toneClassName: 'text-blue-700 dark:text-blue-500',
      },
      {
        icon: FileTextIcon,
        id: 'proposta',
        leads: 3,
        locked: false,
        name: 'Proposta',
        toneClassName: 'text-yellow-700 dark:text-yellow-500',
      },
      {
        icon: HandshakeIcon,
        id: 'negociacao',
        leads: 2,
        locked: false,
        name: 'Negociação',
        toneClassName: 'text-violet-700 dark:text-violet-500',
      },
    ],
  },
  {
    closed: true,
    id: 'ganho',
    label: 'Ganho',
    stages: [
      {
        icon: TrophyIcon,
        id: 'fechado-ganho',
        leads: 12,
        locked: true,
        name: 'Ganho',
        toneClassName: 'text-green-700 dark:text-green-500',
      },
    ],
  },
  {
    closed: true,
    id: 'perdido',
    label: 'Perdido',
    stages: [
      {
        icon: XCircleIcon,
        id: 'fechado-perdido',
        leads: 0,
        locked: true,
        name: 'Perdido',
        toneClassName: 'text-destructive-foreground',
      },
    ],
  },
]
