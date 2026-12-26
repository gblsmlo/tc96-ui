import {
  ProductivityWidget2,
  type ProductivityWidget2Props,
} from '@tc96/blocks/widgets/productivity-widget/productivity-widget-2'
import { type ReactElement, useState } from 'react'
import { avatarUrl } from '../../../../test-utils/avatar-url.ts'

export const productivityWidget2Args = {
  locale: 'pt-BR',
  description: 'Site responsivo de uma loja de roupas.',
  endLabel: '25 mai.',
  people: [
    { id: 'ana', imageUrl: avatarUrl('Ana Martins'), label: 'Ana Martins' },
    {
      id: 'gabriel',
      imageUrl: avatarUrl('Gabriel Melo'),
      label: 'Gabriel Melo',
    },
    {
      id: 'marina',
      imageUrl: avatarUrl('Marina Souza'),
      label: 'Marina Souza',
    },
    { id: 'joao', imageUrl: avatarUrl('João Lima'), label: 'João Lima' },
  ],
  startLabel: '10 mai.',
  subtasks: [
    { done: true, id: 'interview', label: 'Entrevista com usuários' },
    { done: true, id: 'map', label: 'Arquitetura da informação' },
    { done: false, id: 'wireframe', label: 'Wireframe' },
    { done: false, id: 'visual', label: 'Design visual' },
  ],
  tags: [
    { id: 'design', label: 'Design' },
    { id: 'web', label: 'Site' },
  ],
  title: 'Site da loja',
} satisfies ProductivityWidget2Props

export function EditableProject({
  onSubtaskToggle,
  subtasks: initialSubtasks = [],
  ...props
}: Readonly<ProductivityWidget2Props>): ReactElement {
  const [subtasks, setSubtasks] = useState(initialSubtasks)

  return (
    <ProductivityWidget2
      {...props}
      onSubtaskToggle={(id, done) => {
        setSubtasks((current) =>
          current.map((subtask) =>
            subtask.id === id ? { ...subtask, done } : subtask,
          ),
        )
        onSubtaskToggle?.(id, done)
      }}
      subtasks={subtasks}
    />
  )
}
