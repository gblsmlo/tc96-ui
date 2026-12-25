import {
  ProductivityWidget2,
  type ProductivityWidget2Props,
} from '@tc96/blocks/application/productivity/widget/productivity-widget-2'
import { type ReactElement, useState } from 'react'

export const productivityWidget2Args = {
  locale: 'pt-BR',
  description: 'Site responsivo de uma loja de roupas.',
  endLabel: '25 mai.',
  people: [
    { id: 'ana', label: 'Ana Martins' },
    { id: 'gabriel', label: 'Gabriel Melo' },
    { id: 'marina', label: 'Marina Souza' },
    { id: 'joao', label: 'João Lima' },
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
