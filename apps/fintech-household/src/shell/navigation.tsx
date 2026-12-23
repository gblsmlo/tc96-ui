import {
  ArrowsLeftRightIcon,
  BankIcon,
  BellIcon,
  CreditCardIcon,
  GearIcon,
  HouseIcon,
  LockKeyIcon,
  PiggyBankIcon,
  SquaresFourIcon,
  TagIcon,
  TargetIcon,
  TreeStructureIcon,
  UserIcon,
  UsersIcon,
} from '@phosphor-icons/react'
import type { ShellNavGroup } from '@tc96/ui/web'

export const navigation: ShellNavGroup[] = [
  {
    items: [
      { href: '/overview', icon: <SquaresFourIcon />, title: 'Visão geral' },
      {
        href: '/transactions',
        icon: <ArrowsLeftRightIcon />,
        title: 'Transações',
      },
      { href: '/accounts', icon: <BankIcon />, title: 'Contas' },
      { href: '/cards', icon: <CreditCardIcon />, title: 'Cartões' },
    ],
    label: 'Dinheiro',
  },
  {
    items: [
      { href: '/budget', icon: <PiggyBankIcon />, title: 'Orçamento' },
      { href: '/goals', icon: <TargetIcon />, title: 'Metas' },
      { href: '/closing', icon: <LockKeyIcon />, title: 'Fechamento do mês' },
    ],
    label: 'Planejamento',
  },
  {
    items: [{ href: '/settings', icon: <GearIcon />, title: 'Configurações' }],
    label: 'Ajustes',
  },
]

export const settingsNavigation: ShellNavGroup[] = [
  {
    items: [
      { href: '/settings/profile', icon: <UserIcon />, title: 'Perfil' },
      {
        href: '/settings/notifications',
        icon: <BellIcon />,
        title: 'Avisos',
      },
    ],
    label: 'Você',
  },
  {
    items: [
      {
        href: '/settings/workspaces',
        icon: <HouseIcon />,
        title: 'Workspaces',
      },
      { href: '/settings/members', icon: <UsersIcon />, title: 'Membros' },
    ],
    label: 'Organização',
  },
  {
    items: [
      {
        href: '/settings/categories',
        icon: <TreeStructureIcon />,
        title: 'Categorias',
      },
      { href: '/settings/tags', icon: <TagIcon />, title: 'Tags' },
    ],
    label: 'Workspace atual',
  },
]

/** Marks the item of `path`, also when `path` is a page below it. */
export const navigationAt = (
  groups: readonly ShellNavGroup[],
  path: string,
): ShellNavGroup[] =>
  groups.map((group) => ({
    ...group,
    items: group.items.map((item) => ({
      ...item,
      active:
        item.href !== undefined &&
        (path === item.href || path.startsWith(`${item.href}/`)),
    })),
  }))
