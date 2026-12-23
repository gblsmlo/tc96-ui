import { defaultSettingsLoadLabels } from '../../shared/labels'
import type { SettingsCatalog4Labels } from './types'

export const defaultSettingsCatalog4Labels: SettingsCatalog4Labels = {
  ...defaultSettingsLoadLabels,
  errorTitle: 'Could not load the stages',
  loading: 'Loading stages',
  actions: (name) => `Actions for ${name}`,
  cancel: 'Cancel',
  createStage: 'Create stage',
  delete: 'Delete',
  description: 'Stages are the steps a lead goes through, grouped by phase',
  dialogAncestor: 'Funnel stages',
  dialogTitle: 'New stage',
  edit: 'Edit',
  moveDown: 'Move down',
  moveUp: 'Move up',
  newStage: 'New stage',
  phase: 'Phase',
  stageDescription: (leads, phaseLabel, closed) => {
    const count =
      leads === 0 ? undefined : `${leads} ${leads === 1 ? 'lead' : 'leads'}`
    if (!closed) return count
    const closes = `Closes as ${phaseLabel.toLowerCase()}`
    return count ? `${count} · ${closes}` : closes
  },
  stageName: 'Stage name',
  title: 'Funnel stages',
}
