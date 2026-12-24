import { ProjectCardWidget, type ProjectCardWidgetProps } from '@tc96/patterns'
import { type ReactElement, useState } from 'react'

export const projectCardWidgetArgs = {
  description: 'A responsive website for a clothing store.',
  endLabel: 'May 25',
  people: [
    { id: 'ana', label: 'Ana Martins' },
    { id: 'gabriel', label: 'Gabriel Melo' },
    { id: 'marina', label: 'Marina Souza' },
    { id: 'joao', label: 'João Lima' },
  ],
  startLabel: 'May 10',
  subtasks: [
    { done: true, id: 'interview', label: 'Interview with users' },
    { done: true, id: 'map', label: 'Information architecture' },
    { done: false, id: 'wireframe', label: 'Wireframe design' },
    { done: false, id: 'visual', label: 'Visual design' },
  ],
  tags: [
    { id: 'design', label: 'Design' },
    { id: 'web', label: 'Website' },
  ],
  title: 'Store website',
} satisfies ProjectCardWidgetProps

export function EditableProject({
  onSubtaskToggle,
  subtasks: initialSubtasks = [],
  ...props
}: Readonly<ProjectCardWidgetProps>): ReactElement {
  const [subtasks, setSubtasks] = useState(initialSubtasks)

  return (
    <ProjectCardWidget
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
