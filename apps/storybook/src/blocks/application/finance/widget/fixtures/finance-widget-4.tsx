import { CurrencyBtcIcon, DiamondIcon } from '@phosphor-icons/react'
import { AssetList, AssetListItem, IconFrame } from '@tc96/patterns'
import type { FinanceWidget4Props } from '@tc96/blocks/application/finance/widget/finance-widget-4'

export const financeWidget4Args = {
  changeFormat: { locale: 'pt-BR', style: 'percent' },
  locale: 'pt-BR',
  children: (
    <AssetList aria-label="Líderes de mercado">
      <AssetListItem
        icon={
          <IconFrame color="#f7931a" shape="rounded">
            <CurrencyBtcIcon aria-hidden="true" />
          </IconFrame>
        }
        meta="24h: +R$ 500,00"
        name="Bitcoin"
        value="R$ 115.485,04"
      />
      <AssetListItem
        icon={
          <IconFrame color="#627eea" shape="rounded">
            <DiamondIcon aria-hidden="true" />
          </IconFrame>
        }
        meta="24h: -R$ 56,10"
        name="Ethereum"
        value="R$ 4.510,64"
      />
    </AssetList>
  ),
  endLabel: '31 mai.',
  segments: [
    {
      change: 0.0044,
      color: '#f7931a',
      id: 'btc',
      label: 'Bitcoin',
      value: 66,
    },
    {
      change: 0.0056,
      color: '#7b91f0',
      id: 'eth',
      label: 'Ethereum',
      value: 20,
    },
    {
      change: 0.0102,
      color: 'var(--muted-foreground)',
      id: 'other',
      label: 'Outros',
      value: 14,
    },
  ],
  startLabel: '1 mai.',
  title: 'Líderes de mercado',
} satisfies FinanceWidget4Props
