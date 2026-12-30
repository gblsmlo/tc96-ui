import {
  ChartBarIcon,
  CreditCardIcon,
  GearIcon,
  HouseIcon,
  LifebuoyIcon,
  UserIcon,
  UsersIcon,
} from '@phosphor-icons/react'
import type {
  AppShellProps,
  ShellAction,
  ShellBreadcrumbItem,
  ShellNavGroup,
  ShellNotification,
  ShellSection,
  ShellSettings,
  ShellUser,
  ShellWorkspace,
} from '@tc96/patterns'

export const appShellControls = {
  include: ['open'] satisfies (keyof AppShellProps)[],
}

export const navigation: ShellNavGroup[] = [
  {
    items: [
      {
        active: true,
        href: '#painel',
        icon: <HouseIcon aria-hidden="true" />,
        title: 'Painel',
      },
      {
        href: '#relatorios',
        icon: <ChartBarIcon aria-hidden="true" />,
        title: 'Relatórios',
      },
      {
        icon: <UsersIcon aria-hidden="true" />,
        items: [
          { href: '#pessoas', title: 'Pessoas' },
          { href: '#empresas', title: 'Empresas' },
        ],
        title: 'Contatos',
      },
    ],
  },
]

export const navigationOnPeople: ShellNavGroup[] = navigation.map((group) => ({
  ...group,
  items: group.items.map((item) => ({
    ...item,
    active: false,
    items: item.items?.map((sub) => ({
      ...sub,
      active: sub.href === '#pessoas',
    })),
  })),
}))

export const helpNavigation: ShellNavGroup[] = [
  {
    items: [
      {
        href: '#ajuda',
        icon: <LifebuoyIcon aria-hidden="true" />,
        title: 'Central de ajuda',
      },
    ],
  },
]

export const longNavigation: ShellNavGroup[] = [
  {
    items: Array.from({ length: 60 }, (_, index) => ({
      href: `#pagina-${index + 1}`,
      icon: <ChartBarIcon aria-hidden="true" />,
      title: `Página ${index + 1}`,
    })),
  },
]

export const settings: ShellSettings = {
  backHref: '#painel',
  navigation: [
    {
      items: [
        {
          active: true,
          href: '#perfil',
          icon: <UsersIcon aria-hidden="true" />,
          title: 'Perfil',
        },
      ],
      label: 'Conta',
    },
  ],
}

export const sections: ShellSection[] = [
  {
    icon: <HouseIcon aria-hidden="true" />,
    id: 'home',
    navigation,
    title: 'Início',
  },
  {
    icon: <LifebuoyIcon aria-hidden="true" />,
    id: 'support',
    navigation: helpNavigation,
    title: 'Suporte',
  },
]

export const user: ShellUser = { email: 'ana@example.com', name: 'Ana Lima' }

export const userActions: ShellAction[] = [
  {
    icon: <UserIcon aria-hidden="true" />,
    label: 'Perfil',
    onSelect: () => undefined,
  },
  {
    icon: <CreditCardIcon aria-hidden="true" />,
    label: 'Cobrança',
    onSelect: () => undefined,
  },
  {
    icon: <GearIcon aria-hidden="true" />,
    label: 'Configurações',
    onSelect: () => undefined,
  },
]

export const workspaces: ShellWorkspace[] = [
  { description: 'Plano anual', id: 'north', name: 'Equipe Norte' },
  { description: 'Plano mensal', id: 'south', name: 'Equipe Sul' },
]

export const breadcrumbs: ShellBreadcrumbItem[] = [
  { href: '#plataforma', label: 'Plataforma' },
  { label: 'Painel' },
]

export const notifications: ShellNotification[] = [
  {
    description: 'O relatório mensal está pronto.',
    id: 'report',
    time: 'há 5 min',
    title: 'Relatório gerado',
    unread: true,
  },
  { id: 'invite', time: 'ontem', title: 'Convite aceito' },
]
