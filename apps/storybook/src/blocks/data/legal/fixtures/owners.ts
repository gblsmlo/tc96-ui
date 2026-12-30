import type { LegalPerson } from '@tc96/blocks/data/legal/legal-1'
import { avatarUrl } from '../../../../test-utils/avatar-url.ts'

export const legalOwners: LegalPerson[] = [
  {
    id: 'beatriz',
    imageUrl: avatarUrl('Beatriz Nogueira'),
    label: 'Beatriz Nogueira',
  },
  {
    id: 'rafael',
    imageUrl: avatarUrl('Rafael Antunes'),
    label: 'Rafael Antunes',
  },
  {
    id: 'camila',
    imageUrl: avatarUrl('Camila Duarte'),
    label: 'Camila Duarte',
  },
  {
    id: 'thiago',
    imageUrl: avatarUrl('Thiago Freitas'),
    label: 'Thiago Freitas',
  },
]
