import type { RecordDialogProjects1Person } from '@tc96/blocks/application/record-dialog/projects/record-dialog-projects-1'

export const recordDialogProjects1People: readonly RecordDialogProjects1Person[] =
  [
    { fallback: 'AS', label: 'Ana Souza', value: 'ana' },
    { fallback: 'BL', label: 'Bruno Lima', value: 'bruno' },
    { fallback: 'CM', label: 'Carla Mendes', value: 'carla' },
  ]

export const recordDialogProjects1Repos: readonly string[] = [
  'lemind/web',
  'lemind/api',
  'lemind/docs',
  'lemind/design',
]
