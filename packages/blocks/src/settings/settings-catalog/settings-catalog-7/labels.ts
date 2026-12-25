import { defaultSettingsLoadLabels } from '../../shared/labels'
import type { SettingsCatalog7Labels } from './types'

export const defaultSettingsCatalog7Labels: SettingsCatalog7Labels = {
  ...defaultSettingsLoadLabels,
  errorTitle: 'Could not load the reasons',
  loading: 'Loading reasons',
  actions: (name) => `Actions for ${name}`,
  allowCustomReason: 'Allow custom reason',
  allowCustomReasonDescription:
    'Salespeople can write their own reason when no option fits',
  archive: 'Archive',
  archived: 'Archived',
  delete: 'Delete',
  description: 'The reasons a salesperson can choose when a lead is lost.',
  edit: 'Edit',
  emptyDescription:
    'Create a reason so that salespeople can say why a lead was lost.',
  emptyTitle: 'No loss reasons yet',
  leadsLost: (leads) => `${leads} ${leads === 1 ? 'lost lead' : 'lost leads'}`,
  lostLeadsDescription:
    'Choose what salespeople must provide when they mark a lead as lost.',
  lostLeadsTitle: 'Lost leads',
  newReason: 'New reason',
  requireReason: 'Require loss reason',
  requireReasonDescription:
    'The salesperson chooses a reason before marking a lead as lost',
  restore: 'Restore',
  title: 'Loss reasons',
}
