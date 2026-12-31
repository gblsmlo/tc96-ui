import type { Module } from '@tc96/blocks/data/modules/modules-1'
import type { CollectionResource } from '../../shared/collection-resource.ts'
import { modules } from './modules.ts'
import { modules1Definition } from '@tc96/blocks/data/modules/modules-1'
import { withTexts } from '@tc96/core/texts'
import { modules1Texts } from '@tc96/locales/pt-BR/blocks/data/modules'

export const modulesResource: CollectionResource<Module> = {
  definition: withTexts(modules1Definition, modules1Texts),
  fields: {
    module: 'name',
    progress: ({ tasksDone, tasksTotal }) => tasksDone / (tasksTotal || 1),
    window: 'startsOn',
  },
  path: '/api/modules',
  records: modules,
}
