import { defaultSettingsLoadLabels } from '../../shared/labels'
import type { SettingsCatalog2Labels } from './types'

export const defaultSettingsCatalog2Labels: SettingsCatalog2Labels = {
  ...defaultSettingsLoadLabels,
  errorTitle: 'Could not load the SLAs',
  loading: 'Loading SLAs',
  description: 'Apply deadlines to the issues that match the automation rules',
  enable: 'Enable SLAs',
  title: 'SLAs',
}
