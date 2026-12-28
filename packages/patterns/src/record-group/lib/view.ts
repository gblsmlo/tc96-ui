import {
  CheckCircleIcon,
  DownloadSimpleIcon,
  PencilSimpleIcon,
  TrashIcon,
} from '@phosphor-icons/react'
import { propertyIcons } from '@tc96/primitives/lib/vocabulary'
import type { PropertyIcon } from '../../properties/shared/property-catalog'
import type { RecordGroupViewLabels } from '../core'
import type {
  RecordGroupIconName,
  RecordGroupTone,
} from './record-group-schema'

export const defaultRecordGroupViewLabels: Required<RecordGroupViewLabels> = {
  add: 'Add',
  clearFilters: 'Clear filters',
  empty: 'Nothing here yet',
  filter: 'Filter',
  filters: 'Filters',
  itemActions: 'Actions',
  itemCheck: 'Complete',
  itemEmpty: 'Nothing here yet',
  loading: 'Loading',
  noMatches: 'Nothing matches the filters',
  sort: 'Sort',
  viewAll: 'View all',
}

const toneColors: Readonly<Record<RecordGroupTone, string | undefined>> = {
  danger: 'var(--destructive-foreground)',
  info: 'var(--info-foreground)',
  neutral: undefined,
  success: 'var(--success-foreground)',
  warning: 'var(--warning-foreground)',
}

export const recordGroupToneColor = (tone: RecordGroupTone | undefined) =>
  tone ? toneColors[tone] : undefined

const defaultIcons: Readonly<Record<string, PropertyIcon>> = {
  ...propertyIcons,
  download: DownloadSimpleIcon,
  edit: PencilSimpleIcon,
  pay: CheckCircleIcon,
  remove: TrashIcon,
}

export function resolveRecordGroupIcon(
  name: RecordGroupIconName | undefined,
  icons: Readonly<Record<string, PropertyIcon>> | undefined,
): PropertyIcon | undefined {
  if (name === undefined) return undefined
  if (icons && Object.hasOwn(icons, name)) return icons[name]
  return Object.hasOwn(defaultIcons, name) ? defaultIcons[name] : undefined
}
