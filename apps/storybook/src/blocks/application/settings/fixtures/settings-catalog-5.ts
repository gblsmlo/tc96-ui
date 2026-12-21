import type {
  SettingsCatalog5Group,
  SettingsCatalog5Status,
} from '@tc96/blocks/application/settings/catalog/settings-catalog-5'
import { propertyToneClassName } from '@tc96/core/property-tone'
import {
  type StatusCategory,
  statusAppearance,
} from '@tc96/primitives/lib/vocabulary'

export interface SettingsCatalog5Wire {
  id: string
  statuses: (Omit<SettingsCatalog5Status, 'icon' | 'toneClassName'> & {
    category: StatusCategory
  })[]
  title: string
}

export const settingsCatalog5Wire: SettingsCatalog5Wire[] = [
  {
    id: 'group-ativos',
    statuses: [
      {
        category: 'backlog',
        id: 'status-rascunho',
        label: 'Rascunho',
        projects: 3,
      },
      {
        category: 'in-progress',
        id: 'status-em-andamento',
        label: 'Em andamento',
        projects: 12,
      },
    ],
    title: 'Ativos',
  },
  {
    id: 'group-encerrados',
    statuses: [
      {
        category: 'done',
        id: 'status-concluido',
        label: 'Concluído',
        projects: 1,
      },
      {
        category: 'canceled',
        id: 'status-cancelado',
        label: 'Cancelado',
      },
    ],
    title: 'Encerrados',
  },
]

export const toSettingsCatalog5Groups = (
  wire: SettingsCatalog5Wire[],
): SettingsCatalog5Group[] =>
  wire.map(({ statuses, ...group }) => ({
    ...group,
    statuses: statuses.map(({ category, ...status }) => ({
      ...status,
      icon: statusAppearance[category].icon,
      toneClassName: propertyToneClassName[statusAppearance[category].tone],
    })),
  }))

export const settingsCatalog5Groups: SettingsCatalog5Group[] =
  toSettingsCatalog5Groups(settingsCatalog5Wire)
