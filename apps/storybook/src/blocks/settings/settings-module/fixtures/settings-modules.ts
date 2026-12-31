import {
  ChartBarIcon,
  ChatsIcon,
  ReceiptIcon,
  UsersThreeIcon,
} from '@phosphor-icons/react'

export const modules = [
  {
    description: 'Acompanhe metas e indicadores em painéis.',
    icon: ChartBarIcon,
    id: 'reports',
    name: 'Relatórios',
  },
  {
    description: 'Converse com clientes sem sair da plataforma.',
    icon: ChatsIcon,
    id: 'inbox',
    name: 'Caixa de entrada',
  },
  {
    description: 'Emita e acompanhe cobranças recorrentes.',
    icon: ReceiptIcon,
    id: 'billing',
    name: 'Cobranças',
  },
  {
    description: 'Organize equipes, cargos e permissões.',
    icon: UsersThreeIcon,
    id: 'people',
    name: 'Pessoas',
  },
]
