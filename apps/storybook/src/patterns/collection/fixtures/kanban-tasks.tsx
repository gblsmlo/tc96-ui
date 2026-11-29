import { propertyToneColor } from '@tc96/ui/lib/property-tone'
import { statusAppearance } from '@tc96/ui/lib/vocabulary'
import { type KanbanColumnData, projectCollection } from '@tc96/ui/patterns'
import { createCollection, type Task, type TaskStatus } from './tasks'

export const projectTaskColumns = (
  tasks: readonly Task[],
): KanbanColumnData<Task>[] =>
  projectCollection(createCollection(tasks), 'status').map((group) => ({
    cards: [...group.records],
    color: propertyToneColor[statusAppearance[group.value as TaskStatus].tone],
    count: group.count,
    id: group.value ?? group.id,
    title: group.label,
  }))
