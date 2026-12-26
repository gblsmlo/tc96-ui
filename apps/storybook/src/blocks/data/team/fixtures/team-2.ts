import type { TeamWorkload } from '@tc96/blocks/data/team/team-2'

const labels = ['Esta semana', '4 jan.', '11 jan.', '18 jan.']

const weeks = (...hours: readonly [planned: number, capacity: number][]) =>
  hours.map(([planned, capacity], index) => ({
    capacity,
    id: `week-${index}`,
    label: labels[index] ?? '',
    planned,
  }))

const member = (
  id: string,
  name: string,
  rest: Omit<TeamWorkload, 'id' | 'name' | 'person'>,
): TeamWorkload => ({ id, name, person: { id, label: name }, ...rest })

export const teamWorkload: readonly TeamWorkload[] = [
  member('rafael', 'Rafael Nunes', {
    role: 'Desenvolvimento',
    timeOff: null,
    unestimated: 2,
    weeks: weeks([46, 32], [38, 32], [30, 32], [12, 32]),
  }),
  member('camila', 'Camila Duarte', {
    role: 'Produto',
    timeOff: null,
    unestimated: 0,
    weeks: weeks([30, 32], [28, 32], [34, 32], [20, 32]),
  }),
  member('helena', 'Helena Prado', {
    role: 'Design',
    timeOff: 'Férias de 4 a 15 de jan.',
    unestimated: 1,
    weeks: weeks([24, 32], [8, 0], [0, 0], [26, 32]),
  }),
  member('otavio', 'Otávio Reis', {
    role: 'Jurídico',
    timeOff: null,
    unestimated: 0,
    weeks: weeks([9, 16], [6, 16], [4, 16], [0, 16]),
  }),
  member('bruna', 'Bruna Leal', {
    role: 'Desenvolvimento',
    timeOff: null,
    unestimated: 5,
    weeks: weeks([14, 32], [10, 32], [6, 32], [0, 32]),
  }),
]
