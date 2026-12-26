import type { Module } from '@tc96/blocks/data/modules/modules-1'
import type { CollectionResource } from '../../shared/collection-resource.ts'
import { modules1DefinitionPtBr } from './modules-1-definition-texts.ts'
import { modules } from './modules.ts'

export const modulesResource: CollectionResource<Module> = {
  definition: modules1DefinitionPtBr,
  fields: {
    module: 'name',
    progress: ({ tasksDone, tasksTotal }) => tasksDone / (tasksTotal || 1),
    window: 'startsOn',
  },
  path: '/api/modules',
  records: modules,
  reduce: (records, { action, ids }) =>
    action === 'favorite' || action === 'unfavorite'
      ? records.map((module) =>
          ids?.includes(module.id)
            ? { ...module, favorite: action === 'favorite' }
            : module,
        )
      : undefined,
}
