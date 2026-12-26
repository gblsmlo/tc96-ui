import { CurrencyBtcIcon, DiamondIcon } from '@phosphor-icons/react'
import type { FinanceWidget10Props } from '@tc96/blocks/widgets/finance-widget/finance-widget-10'
import { IconFrame } from '@tc96/patterns'

export const financeWidget10Args = {
  assets: [
    {
      icon: (
        <IconFrame color="#f7931a" shape="rounded">
          <CurrencyBtcIcon aria-hidden="true" />
        </IconFrame>
      ),
      id: 'btc',
      meta: '24h: +R$ 500,00',
      name: 'Bitcoin',
      value: 'R$ 115.485,04',
    },
    {
      icon: (
        <IconFrame color="#627eea" shape="rounded">
          <DiamondIcon aria-hidden="true" />
        </IconFrame>
      ),
      id: 'eth',
      meta: '24h: -R$ 56,10',
      name: 'Ethereum',
      value: 'R$ 4.510,64',
    },
  ],
  title: 'Líderes de mercado',
} satisfies FinanceWidget10Props
