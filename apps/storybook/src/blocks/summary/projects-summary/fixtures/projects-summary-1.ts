import type { ProjectsSummary1Value } from '@tc96/blocks/summary'

export const projectsSummary1Value: ProjectsSummary1Value = {
  active: {
    caption: 2,
    parts: { atRisk: 3, offTrack: 2, onTrack: 9 },
    value: 14,
  },
  cost: {
    caption: 1,
    history: [
      58_200, 61_900, 60_400, 66_800, 64_100, 69_500, 67_200, 71_800, 70_600,
      74_300,
    ],
    value: 74_300,
  },
  hours: { caption: 640, progress: { max: 640, value: 486 }, value: 486 },
  milestones: {
    caption: 2,
    next: { date: '2026-12-14', name: 'Entrega do portal do cliente' },
    value: 8,
  },
}
