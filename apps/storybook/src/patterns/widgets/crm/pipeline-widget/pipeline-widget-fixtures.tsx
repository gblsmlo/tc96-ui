import type { PipelineWidgetProps } from '@tc96/patterns'

export const pipelineWidgetArgs = {
  countLabel: (count) => `${count} deals`,
  stages: [
    { count: 18, id: 'lead', label: 'Lead', value: 96000 },
    { count: 11, id: 'qualified', label: 'Qualified', value: 74500 },
    { count: 6, id: 'proposal', label: 'Proposal', value: 52000 },
    { count: 3, id: 'negotiation', label: 'Negotiation', value: 31000 },
    { count: 2, id: 'won', label: 'Won', value: 18400 },
  ],
  title: 'Sales pipeline',
} satisfies PipelineWidgetProps
