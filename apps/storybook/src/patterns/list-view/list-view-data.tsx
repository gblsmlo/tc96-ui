import {
  type CollectionItem,
  createItemCollection,
  itemStatusOptions,
} from '../collection/fixtures/default-collection'
import {
  createCollection,
  initialTasks,
  statusOptions,
  type Task,
} from '../collection/fixtures/tasks'

export const tasksWithoutInProgress = initialTasks.filter(
  (task) => task.status !== 'in-progress',
)

export const createTaskCollection = (
  records: readonly Task[],
  groupIcon: boolean,
) => {
  const collection = createCollection(records)
  if (!groupIcon) return collection
  return {
    ...collection,
    groupings: collection.groupings.map((grouping) => {
      if (grouping.id !== 'status') return grouping
      return {
        ...grouping,
        options: grouping.options.map((option) => {
          const Icon = statusOptions.find(
            (status) => status.value === option.id,
          )?.icon
          return Icon
            ? { ...option, icon: <Icon aria-hidden="true" /> }
            : option
        }),
      }
    }),
  }
}

export const createItemListCollection = (
  records: readonly CollectionItem[],
  groupIcon = true,
) => {
  const collection = createItemCollection(records)
  if (!groupIcon) return collection
  return {
    ...collection,
    groupings: collection.groupings.map((grouping) => ({
      ...grouping,
      options: grouping.options.map((option) => {
        const Icon = itemStatusOptions.find(
          (status) => status.value === option.id,
        )?.icon
        return Icon ? { ...option, icon: <Icon aria-hidden="true" /> } : option
      }),
    })),
  }
}
