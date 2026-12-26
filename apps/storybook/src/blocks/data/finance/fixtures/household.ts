import type {
  InstallmentMonth,
  InstallmentPurchase,
} from '@tc96/blocks/data/finance/finance-6'

const purchase = (
  id: string,
  title: string,
  amountCents: number,
  paid: number,
  count: number,
  endsOn: string,
  card = 'Cartão final 4021',
): InstallmentPurchase => ({
  amountCents,
  card,
  count,
  endsOn,
  id,
  paid,
  remainingCents: amountCents * (count - paid),
  title,
})

export const householdInstallments: readonly InstallmentPurchase[] = [
  purchase('phone', 'Celular', 24_900, 10, 12, '2027-02-01'),
  purchase('fridge', 'Geladeira', 31_900, 6, 10, '2027-04-01'),
  purchase('course', 'Curso de inglês', 18_000, 5, 12, '2027-07-01'),
  purchase('tires', 'Pneus', 21_500, 1, 4, '2027-03-01', 'Cartão final 7733'),
  purchase('sofa', 'Sofá', 28_000, 2, 10, '2027-08-01', 'Cartão final 7733'),
]

export const householdCards = [
  { id: 'Cartão final 4021', label: 'Cartão final 4021' },
  { id: 'Cartão final 7733', label: 'Cartão final 7733' },
]

const monthNames = [
  'jan.',
  'fev.',
  'mar.',
  'abr.',
  'mai.',
  'jun.',
  'jul.',
  'ago.',
]

export const householdInstallmentMonths: readonly InstallmentMonth[] =
  monthNames.map((label, index) => ({
    amountCents: householdInstallments
      .filter(({ count, paid }) => count - paid > index)
      .reduce((sum, { amountCents }) => sum + amountCents, 0),
    id: label,
    label,
  }))
