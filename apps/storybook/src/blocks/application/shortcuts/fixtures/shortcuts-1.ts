import {
  CalendarPlusIcon,
  InvoiceIcon,
  LifebuoyIcon,
  UsersThreeIcon,
} from '@phosphor-icons/react'

export const shortcuts = [
  {
    description: 'Marque uma reunião com o time.',
    icon: CalendarPlusIcon,
    id: 'schedule',
    title: 'Agendar reunião',
  },
  {
    description: 'Gere uma cobrança para um cliente.',
    icon: InvoiceIcon,
    id: 'invoice',
    title: 'Emitir fatura',
  },
  {
    description: 'Convide pessoas para o espaço de trabalho.',
    icon: UsersThreeIcon,
    id: 'invite',
    title: 'Convidar pessoas',
  },
  {
    description: 'Abra a central de ajuda em uma nova página.',
    href: '/ajuda',
    icon: LifebuoyIcon,
    id: 'help',
    title: 'Central de ajuda',
  },
]
