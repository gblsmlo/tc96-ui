import { ScatterChart } from '@tc96/patterns'
import { useState } from 'react'
import { type Account, accounts } from '../fixtures/accounts'

const currency = new Intl.NumberFormat('en-US', {
  currency: 'USD',
  maximumFractionDigits: 0,
  style: 'currency',
})

const percent = new Intl.NumberFormat('en-US', { style: 'percent' })

const formatAccount = (account: Account) =>
  `${account.name} (${account.segment}): ${currency.format(account.monthlyRevenue)}, ${percent.format(account.retention)} retention, ${account.seats} seats`

export const accountsArgs = {
  ariaLabel: 'Account retention by monthly revenue',
  color: (account: Account) => account.segment,
  colorLabel: 'Segment',
  data: accounts,
  formatTooltip: formatAccount,
  getKey: (account: Account) => account.id,
  height: 360,
  size: (account: Account) => account.seats,
  x: (account: Account) => account.monthlyRevenue,
  xLabel: 'Monthly revenue',
  y: (account: Account) => account.retention,
  yLabel: 'Retention',
}

export function AccountScatterWithDetail() {
  const [selected, setSelected] = useState<Account | null>(null)

  return (
    <div className="grid gap-4 md:grid-cols-[1fr_16rem]">
      <ScatterChart {...accountsArgs} onSelect={setSelected} />
      {selected ? (
        <dl className="grid content-start gap-2 text-sm">
          <dt className="text-muted-foreground">Account</dt>
          <dd className="font-medium">{selected.name}</dd>
          <dt className="text-muted-foreground">Segment</dt>
          <dd>{selected.segment}</dd>
          <dt className="text-muted-foreground">Monthly revenue</dt>
          <dd>{currency.format(selected.monthlyRevenue)}</dd>
          <dt className="text-muted-foreground">Retention</dt>
          <dd>{percent.format(selected.retention)}</dd>
          <dt className="text-muted-foreground">Seats</dt>
          <dd>{selected.seats}</dd>
        </dl>
      ) : (
        <p className="text-muted-foreground text-sm">Select a point</p>
      )}
    </div>
  )
}
