import { defaultSettingsLoadLabels } from '../../shared/labels'
import type { SettingsAgent2Labels } from './types'

export const defaultSettingsAgent2Labels: SettingsAgent2Labels = {
  ...defaultSettingsLoadLabels,
  errorTitle: 'Could not load the execution settings',
  loading: 'Loading execution settings',
  concurrency: 'Concurrency',
  concurrencyDescription: 'How many tasks the agent runs at the same time',
  concurrencyInvalid: (max) =>
    max === undefined
      ? 'Enter a whole number of at least 1'
      : `Enter a whole number from 1 to ${max}`,
  concurrencyUnit: 'tasks',
  description: 'Where the agent runs and the model it calls.',
  model: 'Model',
  modelDescription: 'The options depend on the runtime',
  modelPlaceholder: 'Choose a model',
  runtime: 'Runtime',
  runtimeDescription: 'The machine or sandbox that executes the tasks',
  runtimePlaceholder: 'Choose a runtime',
  title: 'Execution',
}
