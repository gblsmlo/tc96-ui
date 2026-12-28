import type { ReactElement } from 'react'
import type { ActivityBrand } from '../core'

export interface ActivityBrandImageProps {
  brand: ActivityBrand
}

export function ActivityBrandImage({
  brand,
}: Readonly<ActivityBrandImageProps>): ReactElement {
  return (
    <img
      alt=""
      className="size-4 object-contain"
      data-slot="activity-brand"
      src={`data:image/svg+xml;charset=utf-8,${encodeURIComponent(brand.svg)}`}
    />
  )
}
