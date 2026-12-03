import { RevenueRegions } from './revenue-regions'
import { RevenueRenewals } from './revenue-renewals'
import type { RevenueProps } from './types'

/**
 * The one revenue block: `context` picks the screen. `renewals` is the renewals
 * review filtered by condition chips, with saved views and bulk actions on the
 * selected renewals; `regions` is the revenue book grouped by region, with the
 * subtotals of each region on its group row.
 */
export function Revenue(props: Readonly<RevenueProps>) {
  switch (props.context) {
    case 'regions':
      return <RevenueRegions key="regions" {...props} />
    case 'renewals':
      return <RevenueRenewals key="renewals" {...props} />
  }
}
