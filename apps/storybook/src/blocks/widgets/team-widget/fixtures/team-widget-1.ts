import type { TeamWidget1Profile } from '@tc96/blocks/widgets/team-widget/team-widget-1'

export const profile: TeamWidget1Profile = {
  availability: { label: 'Disponível', tone: 'success' },
  id: 'marina',
  name: 'Marina Costa',
  role: 'Designer de produto',
  stats: [
    { id: 'projects', label: 'Projetos', value: 24 },
    { id: 'followers', label: 'Seguidores', value: 1280 },
    { id: 'following', label: 'Seguindo', value: 312 },
  ],
}
