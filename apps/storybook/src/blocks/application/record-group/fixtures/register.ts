import type { RecordGroupDetails3Labels } from '@tc96/ui/blocks/application/record-group/details/record-group-details-3'
import { propertyLabels } from '@tc96/ui/lib/vocabulary'
import { shellLabels } from './shell.tsx'

export const registerLabels: Partial<RecordGroupDetails3Labels> = {
  ...shellLabels,
  author: 'Autor',
  copy: 'Copiar',
  createdAt: propertyLabels.createdAt,
  empty: 'Nenhum registro ainda',
  id: 'ID',
  loading: 'Carregando registro',
  title: 'Registro',
  updatedAt: 'Atualizado em',
}

export const registerValues = {
  author: { label: 'Gabriel Melo', value: 'gabriel' },
  createdAt: '2026-09-09T14:20:00Z',
  locale: 'pt-BR',
  recordId: 'lead_01JH8Q2X4V',
  timeZone: 'UTC',
  updatedAt: '2026-11-12T09:05:00Z',
}
