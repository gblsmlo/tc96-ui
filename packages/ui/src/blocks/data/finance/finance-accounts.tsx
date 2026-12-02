import { ArrowRightIcon } from '@phosphor-icons/react'
import type { PropertyIcon } from '@tc96/ui/patterns/properties/core'
import type { SVGProps } from 'react'
import type { FinanceAccountOption } from './contexts/definition'
import { financeAccountTypeIcons, financeAccountTypes } from './finance-options'
import type {
  FinanceAccount,
  FinanceAccountType,
  FinanceDirection,
  FinanceLabels,
} from './types'

export const financeAccountTypeOf = (
  type: string | null | undefined,
): FinanceAccountType =>
  financeAccountTypes.find((known) => known === type) ?? 'other'

/** Renders the account type icon of a `Finance` record. Takes prepared values and never fetches. */
export function FinanceAccountTypeIcon({
  'aria-hidden': _hidden,
  label,
  type,
  ...props
}: Readonly<
  SVGProps<SVGSVGElement> & {
    /** Accessible name of the element. */
    label: string
    /** The type of the record. */
    type: FinanceAccountType
  }
>) {
  const Icon = financeAccountTypeIcons[type]
  return <Icon {...props} aria-label={label} role="img" />
}

const accountIconOf =
  (type: FinanceAccountType, label: string): PropertyIcon =>
  (props) => <FinanceAccountTypeIcon {...props} label={label} type={type} />

export function financeAccountsFor(
  accounts: readonly FinanceAccount[],
  directions: readonly FinanceDirection[],
  keepId: string | null = null,
): FinanceAccount[] {
  const cardOffered = directions.every((direction) => direction !== 'in')
  return accounts.filter(
    (account) =>
      cardOffered ||
      financeAccountTypeOf(account.type) !== 'credit_card' ||
      account.id === keepId,
  )
}

export function financeAccountOptions(
  accounts: readonly FinanceAccount[],
  labels: FinanceLabels,
): FinanceAccountOption[] {
  return accounts.map((account) => {
    const type = financeAccountTypeOf(account.type)
    return {
      icon: accountIconOf(type, labels.accountTypes[type]),
      id: account.id,
      label: account.label,
    }
  })
}

/** Renders the account mark of a `Finance` record. Takes prepared values and never fetches. */
export function FinanceAccountMark({
  labels,
  type,
}: Readonly<{
  /** Texts the component shows; any key left out keeps its pt-BR default. */
  labels: FinanceLabels
  /** The type of the record. */
  type: string | null | undefined
}>) {
  const known = financeAccountTypeOf(type)
  return (
    <FinanceAccountTypeIcon
      className="size-4 shrink-0 text-muted-foreground"
      label={labels.accountTypes[known]}
      type={known}
    />
  )
}

/** Renders the account text part of `Finance`. Takes prepared data through props; it never fetches or persists. */
export function FinanceAccountText({
  label,
  labels,
  type,
}: Readonly<{
  /** Accessible name of the element. */
  label: string | null
  /** Texts the component shows; any key left out keeps its pt-BR default. */
  labels: FinanceLabels
  /** The type of the record. */
  type: string | null | undefined
}>) {
  if (label === null || label === '') return null
  return (
    <span className="flex min-w-0 items-center gap-1.5" title={label}>
      <FinanceAccountMark labels={labels} type={type} />
      <span className="truncate">{label}</span>
    </span>
  )
}

interface TransferEnd {
  label: string
  type: string | null | undefined
}

/** Renders the transfer accounts part of `Finance`. Takes prepared data through props; it never fetches or persists. */
export function FinanceTransferAccounts({
  from,
  labels,
  to,
}: Readonly<{
  /** Id of the source account. */
  from: TransferEnd
  /** Texts the component shows; any key left out keeps its pt-BR default. */
  labels: FinanceLabels
  /** Id of the destination account. */
  to: TransferEnd
}>) {
  const name = labels.transferAccounts(from.label, to.label)
  return (
    <fieldset
      aria-label={name}
      className="m-0 flex min-w-0 items-center gap-1.5 border-0 p-0"
      title={name}
    >
      {from.type === null ? null : (
        <FinanceAccountMark labels={labels} type={from.type} />
      )}
      <span className="truncate">{from.label}</span>
      <ArrowRightIcon aria-hidden="true" className="size-3.5 shrink-0" />
      {to.type === null ? null : (
        <FinanceAccountMark labels={labels} type={to.type} />
      )}
      <span className="truncate">{to.label}</span>
    </fieldset>
  )
}
