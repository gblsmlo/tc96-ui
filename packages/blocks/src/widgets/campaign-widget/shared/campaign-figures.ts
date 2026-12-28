import { formatAmount } from '@tc96/core/helpers/format'
import type { CampaignNumbers, CampaignNumbersLabels } from './types'

/** The numbers of a campaign already written, what it brought apart from what it cost; one left out has no figure. */
export function campaignFiguresOf(
  numbers: CampaignNumbers,
  {
    currency,
    labels,
    locale,
  }: { currency: string; labels: CampaignNumbersLabels; locale: string },
) {
  const count = (value: number) =>
    formatAmount(value, { locale, style: 'decimal' })
  const percent = (value: number) =>
    formatAmount(value, { locale, maximumFractionDigits: 1, style: 'percent' })
  const money = (cents: number) =>
    formatAmount(cents / 100, { currency, locale, style: 'currency' })
  const figureOf = <Id extends string>(
    id: Id,
    label: string,
    value: number | undefined,
    format: (value: number) => string,
  ) => (value === undefined ? [] : [{ id, label, value: format(value) }])

  return {
    costs: [
      ...figureOf('spend', labels.spend, numbers.spendCents, money),
      ...figureOf(
        'costPerLead',
        labels.costPerLead,
        numbers.costPerLeadCents,
        money,
      ),
      ...figureOf(
        'costPerContract',
        labels.costPerContract,
        numbers.costPerContractCents,
        money,
      ),
    ],
    results: [
      ...figureOf('leads', labels.leads, numbers.leads, count),
      ...figureOf('contracts', labels.contracts, numbers.contracts, count),
      ...figureOf('conversion', labels.conversion, numbers.conversion, percent),
    ],
  }
}
