import type { TaskProgressWidgetProps } from '@tc96/patterns'

export const taskProgressWidgetArgs = {
  change: 0.12,
  changeLabel: 'vs. last quarter',
  chartLabel: 'Tasks completed by month',
  data: [
    { label: 'Jan', value: 64 },
    { label: 'Feb', value: 92 },
    { label: 'Mar', value: 71 },
  ],
  stats: [
    { id: 'finished', label: 'Finished', value: 227 },
    { id: 'reviewed', label: 'Reviewed', value: 152 },
    { id: 'late', label: 'Late', value: 18 },
  ],
  title: 'Task progress',
} satisfies TaskProgressWidgetProps
