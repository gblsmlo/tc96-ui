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
      name: 'Ethereum',
      value: 'R$ 4.510,64',
    },
  ],
  changeFormat: { locale: 'pt-BR', style: 'percent' },
  title: 'Líderes de mercado',
} satisfies FinanceWidget10Props

export const assetPeriods = [
  { label: '15m', value: '15m' },
  { label: '30m', value: '30m' },
  { label: '1h', value: '1h' },
  { label: '24h', value: '24h' },
] as const

export type AssetPeriod = (typeof assetPeriods)[number]['value']

export const assetChanges: Record<AssetPeriod, Record<string, number>> = {
  '15m': { btc: -0.0004, eth: 0.0011 },
  '30m': { btc: 0.0009, eth: -0.0016 },
  '1h': { btc: 0.0021, eth: 0 },
  '24h': { btc: 0.0043, eth: -0.0123 },
}
