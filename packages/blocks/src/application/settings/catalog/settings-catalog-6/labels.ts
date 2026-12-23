import { defaultSettingsLoadLabels } from '../../shared/labels'
import type {
  SettingsCatalog6ActionType,
  SettingsCatalog6Labels,
} from './types'

const actionTypeLabels: Record<SettingsCatalog6ActionType, string> = {
  call: 'Call',
  email: 'Email',
  'follow-up': 'Follow-up',
  meeting: 'Meeting',
  proposal: 'Proposal',
}

export const defaultSettingsCatalog6Labels: SettingsCatalog6Labels = {
  ...defaultSettingsLoadLabels,
  errorTitle: 'Could not load the next actions',
  loading: 'Loading next actions',
  actionType: (type) => actionTypeLabels[type],
  actions: (title) => `Actions for ${title}`,
  blockStageChanges: 'Block stage change',
  blockStageChangesDescription:
    'Leads only move to the next stage when every required action is completed. When off, it only warns.',
  delete: 'Delete',
  description: 'Actions a lead must complete before leaving each open stage.',
  edit: 'Edit',
  emptyDescription: 'Add actions to the stages that leads go through.',
  emptyStage: 'Leads move forward without required actions',
  emptyTitle: 'No next actions yet',
  gatesTitle: 'Stage blocking',
  leaving: (stage) => `Leaving ${stage}`,
  newAction: 'New action',
  required: (title) => `Required: ${title}`,
  title: 'Next actions',
}
