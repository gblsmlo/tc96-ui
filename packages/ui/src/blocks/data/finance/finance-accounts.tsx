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

export function FinanceAccountTypeIcon({
  'aria-hidden': _hidden,
  label,
  type,
  ...props
}: Readonly<
  SVGProps<SVGSVGElement> & { label: string; type: FinanceAccountType }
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

export function FinanceAccountMark({
  labels,
  type,
}: Readonly<{ labels: FinanceLabels; type: string | null | undefined }>) {
  const known = financeAccountTypeOf(type)
  return (
    <FinanceAccountTypeIcon
      className="size-4 shrink-0 text-muted-foreground"
      label={labels.accountTypes[known]}
      type={known}
    />
  )
}

export function FinanceAccountText({
  label,
  labels,
  type,
}: Readonly<{
  label: string | null
  labels: FinanceLabels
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

export function FinanceTransferAccounts({
  from,
  labels,
  to,
}: Readonly<{ from: TransferEnd; labels: FinanceLabels; to: TransferEnd }>) {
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
