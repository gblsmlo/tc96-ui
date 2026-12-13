import type { ListVariant } from '@tc96/patterns'

export const listElements = ['div', 'a', 'button'] as const

export type ListElement = (typeof listElements)[number]

export interface ListControls {
  actions: boolean
  description: string
  element: ListElement
  iconColor: string
  title: string
  variant: ListVariant
}

export const listControlArgs: ListControls = {
  actions: true,
  description: 'Updated 2 hours ago by Anna',
  element: 'div',
  iconColor: '',
  title: 'Quarterly report',
  variant: 'outline',
}
