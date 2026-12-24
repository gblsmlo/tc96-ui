import type { StatListProps } from '@tc96/patterns'

export const statListArgs = {
  stats: [
    { id: 'current', label: 'This month', value: '$12,450' },
    { id: 'previous', label: 'Last month', value: '$10,230' },
    { id: 'goal', label: 'Goal', value: '$15,000' },
  ],
} satisfies StatListProps
