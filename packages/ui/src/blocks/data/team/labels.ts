import { propertyLabels, viewSettingsLabels } from '@tc96/ui/lib/vocabulary'
import { defaultDataPriorityLabels } from '../shared/properties/data-priority'
import {
  defaultTableLoadLabels,
  defaultTableSettingsLabels,
} from '../shared/table/labels'
import type { TeamLabels, TeamLabelsOverride } from './types'

export const defaultTeamLabels: TeamLabels = {
  ...defaultTableLoadLabels,
  ...defaultTableSettingsLabels,
  activity: (percent) => `Atividade de ${percent}`,
  clearFilters: viewSettingsLabels.clearFilters,
  columns: {
    activity: 'Atividade',
    joined: 'Entrada',
    lastSeen: 'Visto por último',
    location: 'Local',
    member: 'Membro',
    priority: propertyLabels.priority,
    rating: 'Avaliação',
    role: 'Papel',
    team: 'Time',
  },
  density: 'Altura das linhas',
  display: viewSettingsLabels.display,
  displayedProperties: 'Propriedades exibidas',
  empty: 'Nenhum membro para exibir.',
  errorTitle: 'Não foi possível carregar os membros',
  filterAll: 'Todos',
  filters: viewSettingsLabels.filters,
  loading: 'Carregando membros',
  pageSize: 'Linhas por página',
  pausedMembers: 'Mostrar membros pausados',
  presence: {
    away: 'Ausente',
    offline: 'Offline',
    online: 'Online',
  },
  priorities: defaultDataPriorityLabels,
  rating: (rating) => `Avaliação ${rating} de 5`,
  save: viewSettingsLabels.savePreference,
  settings: 'Configurações',
  sorting: viewSettingsLabels.sortBy,
  summary: (count) => (count === 1 ? '1 membro' : `${count} membros`),
  teamMembers: (team) => `Pessoas do time ${team}`,
  title: 'Membros',
  toolbar: 'Controles dos membros',
  you: '(Você)',
}

export function resolveTeamLabels(
  labels: TeamLabelsOverride | undefined,
): TeamLabels {
  return {
    ...defaultTeamLabels,
    ...labels,
    columns: { ...defaultTeamLabels.columns, ...labels?.columns },
    densities: { ...defaultTeamLabels.densities, ...labels?.densities },
    presence: { ...defaultTeamLabels.presence, ...labels?.presence },
    priorities: { ...defaultTeamLabels.priorities, ...labels?.priorities },
  }
}
