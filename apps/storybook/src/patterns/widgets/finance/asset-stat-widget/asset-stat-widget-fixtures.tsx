import { LightningIcon } from '@phosphor-icons/react'
import { type AssetStatWidgetProps, IconFrame } from '@tc96/patterns'

export const assetStatWidgetArgs = {
  change: -0.0018,
  format: { minimumIntegerDigits: 2, style: 'percent' },
  icon: (
    <IconFrame color="#a855f7" shape="rounded">
      <LightningIcon aria-hidden="true" />
    </IconFrame>
  ),
  label: 'Reward rate',
  name: 'Zcash',
  symbol: 'ZEC',
  value: 0.0934,
} satisfies AssetStatWidgetProps
