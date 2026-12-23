import type { Contribution, Goal } from '../../domain/types.ts'
import { closings } from './closings.ts'

const contribution = (
  id: string,
  personId: string,
  date: string,
  amountCents: number,
  accountId = 'acc-savings',
): Contribution => ({
  accountId,
  amountCents,
  date,
  fromClosingMonth: null,
  id,
  personId,
})

const fromClosings = (goalId: string): Contribution[] =>
  closings.flatMap(({ closedById, closedOn, destination, month, summary }) =>
    destination.type === 'goal' && destination.goalId === goalId
      ? [
          {
            accountId: 'acc-savings',
            amountCents: summary.surplusCents,
            date: closedOn,
            fromClosingMonth: month,
            id: `contribution-closing-${month}`,
            personId: closedById,
          },
        ]
      : [],
  )

export const goals: Goal[] = [
  {
    contributions: [
      contribution('contribution-trip-1', 'helena', '2026-09-15', 50_000),
      contribution('contribution-trip-2', 'caio', '2026-10-15', 30_000),
      ...fromClosings('goal-trip'),
      contribution('contribution-trip-3', 'helena', '2026-11-15', 50_000),
    ],
    dueOn: '2027-07-10',
    id: 'goal-trip',
    name: 'Viagem para Salvador',
    targetCents: 800_000,
    workspaceId: 'ws-casa',
  },
  {
    contributions: [
      contribution('contribution-reserve-1', 'helena', '2026-09-03', 400_000),
      contribution('contribution-reserve-2', 'caio', '2026-10-06', 100_000),
      contribution('contribution-reserve-3', 'helena', '2026-12-07', 100_000),
    ],
    dueOn: '2027-12-31',
    id: 'goal-reserve',
    name: 'Reserva de emergência',
    targetCents: 2_000_000,
    workspaceId: 'ws-casa',
  },
  {
    contributions: [
      contribution('contribution-washer-1', 'caio', '2026-09-20', 160_000),
      contribution('contribution-washer-2', 'helena', '2026-11-16', 80_000),
    ],
    dueOn: '2026-11-30',
    id: 'goal-washer',
    name: 'Máquina de lavar',
    targetCents: 240_000,
    workspaceId: 'ws-casa',
  },
  {
    contributions: [
      contribution(
        'contribution-camera-1',
        'helena',
        '2026-10-12',
        110_000,
        'acc-helena-invest',
      ),
    ],
    dueOn: '2026-12-20',
    id: 'goal-camera',
    name: 'Câmera nova',
    targetCents: 150_000,
    workspaceId: 'ws-helena',
  },
]
