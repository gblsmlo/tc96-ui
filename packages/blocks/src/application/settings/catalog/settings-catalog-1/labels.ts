import { propertyLabels } from '@tc96/primitives/lib/vocabulary'
import { defaultSettingsLoadLabels } from '../../shared/labels'
import type { SettingsCatalog1Labels } from './types'

const plural = (value: number, one: string, many: string) =>
  `${value} ${value === 1 ? one : many}`

export const defaultSettingsCatalog1Labels: SettingsCatalog1Labels = {
  ...defaultSettingsLoadLabels,
  errorTitle: 'Could not load the tags',
  loading: 'Loading tags',
  actions: (name) => `Actions for ${name}`,
  addSubtag: 'Add subtag',
  delete: 'Delete',
  description: 'Organize leads and tasks with tags and subtags.',
  edit: 'Edit',
  emptyDescription: 'Create a tag to organize leads and tasks.',
  emptyTitle: 'No tags yet',
  newTag: 'New tag',
  title: propertyLabels.tags,
  usage: (leads, tasks) =>
    `${plural(leads, 'lead', 'leads')} · ${plural(tasks, 'task', 'tasks')}`,
}
