import type {
  RecordDialogLegal1OabLawyer,
  RecordDialogLegal1Option,
  RecordDialogLegal1Person,
} from '@tc96/blocks/records/record-dialog-legal/record-dialog-legal-1'
import type {
  RecordDialogLegal2Count,
  RecordDialogLegal2CountRequest,
  RecordDialogLegal2Kind,
  RecordDialogLegal2Lawsuit,
  RecordDialogLegal2Publication,
} from '@tc96/blocks/records/record-dialog-legal/record-dialog-legal-2'
import {
  addCalendarDays,
  type CalendarDate,
  calendarDateKey,
  calendarDayOfWeek,
  parseCalendarDateKey,
} from '@tc96/core/helpers/calendar-date'

export const recordDialogLegal1HeldNumber = '1000890-67.2024.5.02.0011'

export const recordDialogLegal1Clients: readonly RecordDialogLegal1Person[] = [
  { fallback: 'AL', label: 'Ada Lovelace', value: 'ada' },
  { fallback: 'GH', label: 'Grace Hopper', value: 'grace' },
  { fallback: 'KJ', label: 'Katherine Johnson', value: 'katherine' },
]

export const recordDialogLegal1Owners: readonly RecordDialogLegal1Person[] = [
  { fallback: 'AA', label: 'Admin Acme', value: 'admin' },
  { fallback: 'AS', label: 'Ana Souza', value: 'ana' },
  { fallback: 'BL', label: 'Bruno Lima', value: 'bruno' },
]

export const recordDialogLegal1Phases: readonly RecordDialogLegal1Option[] = [
  { id: 'initial', label: 'Despacho inicial' },
  { id: 'discovery', label: 'Instrução' },
  { id: 'judgment', label: 'Sentença' },
  { id: 'appeal', label: 'Recurso' },
]

export const recordDialogLegal1MatterPhases: readonly RecordDialogLegal1Option[] =
  [
    { id: 'intake', label: 'Triagem' },
    { id: 'analysis', label: 'Análise' },
    { id: 'negotiation', label: 'Negociação' },
  ]

export const recordDialogLegal1Actions: readonly RecordDialogLegal1Option[] = [
  { id: 'indemnity', label: 'Ação de indenização' },
  { id: 'collection', label: 'Ação de cobrança' },
  { id: 'labor', label: 'Reclamação trabalhista' },
]

export const recordDialogLegal1Subjects: readonly RecordDialogLegal1Option[] = [
  { id: 'moral-damages', label: 'Danos morais' },
  { id: 'material-damages', label: 'Danos materiais' },
  { id: 'overtime', label: 'Horas extras' },
]

export const recordDialogLegal1Venues: readonly string[] = [
  'Foro Central Cível',
  'Foro Regional de Pinheiros',
]

export const recordDialogLegal1Divisions: readonly string[] = [
  '1ª Vara Cível',
  '2ª Vara Cível',
]

export const recordDialogLegal1Contracts: readonly RecordDialogLegal1Option[] =
  [
    { id: 'fee-2025-014', label: 'Contrato de honorários 2025/014' },
    { id: 'success-2025-021', label: 'Contrato de êxito 2025/021' },
  ]

const avatarOne =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' fill='%23dbe4f0'/%3E%3Ccircle cx='32' cy='25' r='11' fill='%238da2c0'/%3E%3Cpath d='M10 64c3-16 14-22 22-22s19 6 22 22z' fill='%238da2c0'/%3E%3C/svg%3E"

const avatarTwo =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' fill='%23efe3d8'/%3E%3Ccircle cx='32' cy='25' r='11' fill='%23c0a08d'/%3E%3Cpath d='M10 64c3-16 14-22 22-22s19 6 22 22z' fill='%23c0a08d'/%3E%3C/svg%3E"

export const recordDialogLegal1Lawyers: readonly RecordDialogLegal1OabLawyer[] =
  [
    {
      avatarUrl: avatarOne,
      id: 'ana',
      name: 'Ana Souza',
      oabNumber: '123456',
      uf: 'SP',
    },
    {
      avatarUrl: avatarTwo,
      id: 'bruno',
      name: 'Bruno Lima',
      oabNumber: '234567',
      uf: 'RJ',
    },
    { id: 'carla', name: 'Carla Menezes', oabNumber: '345678', uf: 'MG' },
  ]

export const recordDialogLegal2Kinds: readonly RecordDialogLegal2Kind[] = [
  { days: 15, id: 'answer', label: 'Contestação', regime: 'business' },
  { days: 15, id: 'reply', label: 'Réplica', regime: 'business' },
  { days: 15, id: 'appeal', label: 'Apelação', regime: 'business' },
  {
    days: 5,
    id: 'clarification',
    label: 'Embargos de declaração',
    regime: 'business',
  },
]

export const recordDialogLegal2Lawsuits: readonly RecordDialogLegal2Lawsuit[] =
  [
    {
      court: 'TJSP',
      id: 'collection',
      number: '1000890-67.2024.8.26.0100',
      title: 'Ação de cobrança contra Comercial Aurora Ltda',
    },
    {
      activeDeadline: {
        fatalDate: '2026-12-21',
        name: 'Manifestação sobre documentos',
      },
      court: 'TJSP',
      id: 'indemnity',
      number: '1004412-15.2025.8.26.0002',
      title: 'Ação de indenização',
    },
    {
      court: 'TRF3',
      id: 'review',
      number: '5002277-31.2025.4.03.6100',
      title: 'Revisão de contrato de financiamento contra a Caixa Demo',
    },
  ]

export const recordDialogLegal2Publications: readonly RecordDialogLegal2Publication[] =
  [
    {
      availableOn: '2026-12-28',
      excerpt:
        'Vistos. Cite-se a parte ré para, querendo, apresentar contestação no prazo legal de 15 dias úteis, sob pena de revelia. Defiro o pedido de juntada dos comprovantes de entrega indicados na petição inicial.',
      id: 'decision',
      lawsuitId: 'collection',
      title: 'Decisão · TJSP',
    },
    {
      availableOn: '2026-10-30',
      excerpt:
        'Manifeste-se a parte autora sobre os documentos juntados pela instituição financeira, no prazo de 15 dias.',
      id: 'order',
      lawsuitId: 'review',
      title: 'Despacho · TRF3',
    },
  ]

const holidays = new Set([
  '2026-11-02',
  '2026-11-15',
  '2026-11-20',
  '2027-02-08',
  '2027-02-09',
])

const stoppedBy = (day: CalendarDate): string | null => {
  const key = calendarDateKey(day)
  if (key >= '2026-12-20' && key <= '2027-01-20') return 'Recesso forense'
  if (holidays.has(key)) return 'Feriado nacional'
  return calendarDayOfWeek(day) % 6 === 0 ? 'Fins de semana' : null
}

const nextOpenDay = (day: CalendarDate, step: 1 | -1): CalendarDate => {
  const next = addCalendarDays(day, step)
  return stoppedBy(next) ? nextOpenDay(next, step) : next
}

/** A small count for the story: business or calendar days, the court recess of one summer and its holidays. */
export function recordDialogLegal2CountOf(
  request: RecordDialogLegal2CountRequest,
): RecordDialogLegal2Count {
  const available = parseCalendarDateKey(request.availableOn)
  const kind = recordDialogLegal2Kinds.find(({ id }) => id === request.kindId)
  const { days, regime } = request.custom ?? kind ?? { days: 0, regime: null }
  if (!available || !regime)
    return {
      message: 'Não há regra para este tipo.',
      request,
      status: 'refused',
    }

  const countedDays = request.doubled ? days * 2 : days
  const published = nextOpenDay(available, 1)
  let fatal = published
  for (let left = countedDays; left > 0; left -= 1)
    fatal =
      regime === 'business' ? nextOpenDay(fatal, 1) : addCalendarDays(fatal, 1)
  if (stoppedBy(fatal)) fatal = nextOpenDay(fatal, 1)

  const internalOffsetDays = request.custom?.internalOffsetDays ?? 2
  let internal = fatal
  for (let left = internalOffsetDays; left > 0; left -= 1)
    internal = nextOpenDay(internal, -1)

  const publishedOn = calendarDateKey(published)
  const fatalDate = calendarDateKey(fatal)
  const skipped: { date: string; reason: string }[] = []
  for (
    let day = addCalendarDays(available, 1);
    calendarDateKey(day) < fatalDate;
    day = addCalendarDays(day, 1)
  ) {
    const reason = stoppedBy(day)
    const date = calendarDateKey(day)
    if (reason && (regime === 'business' || date < publishedOn))
      skipped.push({ date, reason })
  }

  return {
    dates: {
      countedDays,
      fatalDate,
      internalDate: calendarDateKey(internal),
      internalOffsetDays,
      publishedOn,
      regime,
      skipped,
    },
    request,
    status: 'counted',
  }
}
