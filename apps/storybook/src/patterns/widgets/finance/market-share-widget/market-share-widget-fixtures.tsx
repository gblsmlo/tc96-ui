import { CurrencyBtcIcon, DiamondIcon } from '@phosphor-icons/react'
import {
  AssetList,
  AssetListItem,
  IconFrame,
  type MarketShareWidgetProps,
} from '@tc96/patterns'

export const marketShareWidgetArgs = {
  children: (
    <AssetList aria-label="Market leaders">
      <AssetListItem
        icon={
          <IconFrame color="#f7931a" shape="rounded">
            <CurrencyBtcIcon aria-hidden="true" />
          </IconFrame>
        }
        meta="24h: +$500.00"
        name="Bitcoin"
        value="$115,485.04"
      />
      <AssetListItem
        icon={
          <IconFrame color="#627eea" shape="rounded">
            <DiamondIcon aria-hidden="true" />
          </IconFrame>
        }
        meta="24h: -$56.10"
        name="Ethereum"
        value="$4,510.64"
      />
    </AssetList>
  ),
  endLabel: 'May 31',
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
      label: 'Others',
      value: 14,
    },
  ],
  startLabel: 'May 1',
  title: 'Market leaders',
} satisfies MarketShareWidgetProps
