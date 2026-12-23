import {
  AddressBookIcon,
  CheckSquareIcon,
  HandshakeIcon,
} from '@phosphor-icons/react'
import type { ShellNavGroup } from '@tc96/ui/web'

export const navigation: ShellNavGroup[] = [
  {
    items: [
      { href: '/deals', icon: <HandshakeIcon />, title: 'Negócios' },
      { href: '/contacts', icon: <AddressBookIcon />, title: 'Contatos' },
    ],
    label: 'CRM',
  },
  {
    items: [{ href: '/tasks', icon: <CheckSquareIcon />, title: 'Tarefas' }],
    label: 'Trabalho',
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
