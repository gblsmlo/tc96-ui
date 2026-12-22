import { CurrencyBtcIcon, DiamondIcon } from '@phosphor-icons/react'
import {
  IconFrame,
  type IconFrameProps,
  iconFrameSizes,
  iconFrameVariantNames,
} from '@tc96/primitives/icon-frame'

export const iconFrameArgs = {
  children: <CurrencyBtcIcon aria-hidden="true" />,
  color: '#f7931a',
}

export const largerIcon = (
  <DiamondIcon aria-label="Diamond" className="size-5" role="img" />
)

export const namedIcon = <CurrencyBtcIcon aria-label="Bitcoin" role="img" />

export const IconFrameSizeRow = (props: IconFrameProps) => (
  <div className="flex items-end gap-4">
    {iconFrameSizes.map((size) => (
      <IconFrame {...props} data-testid={size} key={size} size={size} />
    ))}
  </div>
)

export const IconFrameVariantRow = (props: IconFrameProps) => (
  <div className="flex items-center gap-4">
    {iconFrameVariantNames.map((variant) => (
      <IconFrame {...props} key={variant} variant={variant} />
    ))}
  </div>
)
