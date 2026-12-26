import { LightningIcon } from '@phosphor-icons/react'
import type { FinanceWidget8Props } from '@tc96/blocks/widgets/finance-widget/finance-widget-8'
import { IconFrame } from '@tc96/patterns'

export const financeWidget8Args = {
  change: -0.0018,
  changeFormat: { locale: 'pt-BR', style: 'percent' },
  format: { locale: 'pt-BR', minimumIntegerDigits: 2, style: 'percent' },
  icon: (
    <IconFrame color="#a855f7" shape="rounded">
      <LightningIcon aria-hidden="true" />
    </IconFrame>
  ),
  label: 'Taxa de recompensa',
  name: 'Zcash',
  symbol: 'ZEC',
  value: 0.0934,
} satisfies FinanceWidget8Props
