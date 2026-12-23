import {
  AddressBookIcon,
  BuildingsIcon,
  CalendarBlankIcon,
  CheckSquareIcon,
  GearIcon,
  HandshakeIcon,
} from '@phosphor-icons/react'
import type { ShellNavGroup } from '@tc96/ui/web'

export const navigation: ShellNavGroup[] = [
  {
    items: [
      { href: '/deals', icon: <HandshakeIcon />, title: 'Negócios' },
      { href: '/contacts', icon: <AddressBookIcon />, title: 'Contatos' },
      { href: '/companies', icon: <BuildingsIcon />, title: 'Empresas' },
    ],
    label: 'CRM',
  },
  {
    items: [
      { href: '/tasks', icon: <CheckSquareIcon />, title: 'Tarefas' },
      { href: '/calendar', icon: <CalendarBlankIcon />, title: 'Agenda' },
    ],
    label: 'Trabalho',
  },
  {
    items: [{ href: '/settings', icon: <GearIcon />, title: 'Configurações' }],
    label: 'Workspace',
  },
]

/** Marks the item of `path`, also when `path` is a page below it. */
export function navigationAt(path: string): ShellNavGroup[] {
  return navigation.map((group) => ({
    ...group,
    items: group.items.map((item) => ({
      ...item,
      active:
        item.href !== undefined &&
        (path === item.href || path.startsWith(`${item.href}/`)),
    })),
  }))
}
