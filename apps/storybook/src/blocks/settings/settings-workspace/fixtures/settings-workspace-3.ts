import type {
  SettingsWorkspace3Organization,
  SettingsWorkspace3Workspace,
} from '@tc96/blocks/settings/settings-workspace/settings-workspace-3'

export interface SettingsWorkspace3Data {
  defaultWorkspaceId: string
  organization: SettingsWorkspace3Organization
  workspaces: SettingsWorkspace3Workspace[]
}

/**
 * What Helena sees: the home of the family and her own two private
 * workspaces. The private ones of Rafael are not sent to her.
 */
export const settingsWorkspace3Data: SettingsWorkspace3Data = {
  defaultWorkspaceId: 'home',
  organization: { kind: 'family', name: 'Família Duarte' },
  workspaces: [
    {
      id: 'home',
      kind: 'home',
      members: [
        { id: 'helena', name: 'Helena' },
        { id: 'rafael', name: 'Rafael' },
        { id: 'lia', name: 'Lia' },
        { id: 'theo', name: 'Theo' },
      ],
      monthStartDay: 5,
      name: 'Casa Duarte',
      splitRule: 'income',
    },
    { id: 'helena', kind: 'private', monthStartDay: 1, name: 'Helena' },
    {
      id: 'helena-freelance',
      kind: 'private',
      monthStartDay: 10,
      name: 'Freelas da Helena',
    },
  ],
}
