import { VideoCameraIcon } from '@phosphor-icons/react'
import type { ProductivityWidget4Props } from '@tc96/blocks/widgets/productivity-widget/productivity-widget-4'

export const productivityWidget4Args = {
  locale: 'pt-BR',
  end: new Date('2026-10-02T15:00:00Z'),
  description: 'Em 30 minutos',
  joinHref: 'https://meet.example.com/product-team',
  joinText: 'meet.example.com/product-team',
  provider: <VideoCameraIcon aria-hidden="true" />,
  start: new Date('2026-10-02T13:30:00Z'),
  timeZone: 'UTC',
  title: 'Reunião com o time de produto',
} satisfies ProductivityWidget4Props
