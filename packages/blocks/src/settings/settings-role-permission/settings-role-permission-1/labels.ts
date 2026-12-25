import { defaultSettingsLoadLabels } from '../../shared/labels'
import type { SettingsRolePermission1Labels } from './types'

export const defaultSettingsRolePermission1Labels: SettingsRolePermission1Labels =
  {
    ...defaultSettingsLoadLabels,
    errorTitle: 'Could not load the permissions',
    loading: 'Loading permissions',
    description: 'Choose what each role can do in the workspace.',
    emptyDescription: 'This role has no configurable capabilities yet.',
    emptyTitle: 'No capabilities',
    role: 'Role',
    title: 'Permissions',
  }
