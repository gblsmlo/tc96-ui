import type { SettingsAgent3Props } from '@tc96/blocks/settings/settings-agent/settings-agent-3'

export const settingsAgent3Access: Pick<
  SettingsAgent3Props,
  'grants' | 'roles' | 'visibility'
> = {
  grants: [
    {
      description: 'ana@acme.com',
      id: 'ana',
      initials: 'AR',
      kind: 'person',
      name: 'Ana Ribeiro',
      role: 'owner',
    },
    {
      description: '12 pessoas',
      id: 'suporte',
      kind: 'team',
      name: 'Suporte ao cliente',
      role: 'user',
    },
    {
      description: '5 pessoas',
      id: 'plataforma',
      kind: 'team',
      name: 'Plataforma',
      role: 'editor',
    },
    {
      description: 'bruno@acme.com',
      id: 'bruno',
      initials: 'BC',
      kind: 'person',
      name: 'Bruno Costa',
      role: 'editor',
    },
    {
      description: 'carla@acme.com',
      id: 'carla',
      initials: 'CM',
      kind: 'person',
      name: 'Carla Mendes',
      role: 'viewer',
    },
  ],
  roles: [
    { label: 'Pode editar', value: 'editor' },
    { label: 'Pode usar', value: 'user' },
    { label: 'Pode ver', value: 'viewer' },
  ],
  visibility: 'private',
}
