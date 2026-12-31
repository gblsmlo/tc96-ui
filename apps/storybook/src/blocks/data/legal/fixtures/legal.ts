import { avatarUrl } from '../../../../test-utils/avatar-url.ts'

const legalOwner = (id: string, label: string) => ({
  id,
  imageUrl: avatarUrl(label),
  label,
})

export const legalOwners = [
  legalOwner('beatriz', 'Beatriz Nogueira'),
  legalOwner('rafael', 'Rafael Antunes'),
  legalOwner('camila', 'Camila Duarte'),
  legalOwner('thiago', 'Thiago Freitas'),
]

export const legalOwnerIds = legalOwners.map(({ id }) => id)

export const legalClients = [
  { id: 'person:11', label: 'Helena Prado' },
  { id: 'company:21', label: 'Moinho Santa Clara Ltda.' },
  { id: 'company:22', label: 'TransVale Logística S.A.' },
  { id: 'company:23', label: 'Clínica Vida Plena' },
  { id: 'person:12', label: 'Otávio Meireles' },
]

export const legalClientIds = ({
  clients,
}: {
  readonly clients: readonly string[]
}) =>
  legalClients
    .filter(({ label }) => clients.includes(label))
    .map(({ id }) => id)
