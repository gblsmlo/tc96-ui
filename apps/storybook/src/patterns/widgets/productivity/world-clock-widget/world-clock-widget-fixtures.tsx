import type { WorldClockWidgetProps } from '@tc96/patterns'

export const worldClockWidgetArgs = {
  clocks: [
    { id: 'paris', label: 'Paris', meta: '22°C', timeZone: 'Europe/Paris' },
    { id: 'london', label: 'London', meta: '20°C', timeZone: 'Europe/London' },
  ],
  label: 'World clock',
  now: new Date('2026-10-02T20:11:20Z'),
} satisfies WorldClockWidgetProps
