import type { ProductivityWidget5Props } from '@tc96/blocks/application/productivity/widget/productivity-widget-5'

export const productivityWidget5Args = {
  locale: 'pt-BR',
  clocks: [
    { id: 'paris', label: 'Paris', meta: '22°C', timeZone: 'Europe/Paris' },
    { id: 'london', label: 'Londres', meta: '20°C', timeZone: 'Europe/London' },
  ],
  now: new Date('2026-10-02T20:11:20Z'),
} satisfies ProductivityWidget5Props
