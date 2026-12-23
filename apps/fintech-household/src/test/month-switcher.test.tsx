import { createRoot } from 'react-dom/client'
import { expect, onTestFinished, test, vi } from 'vitest'
import { page } from 'vitest/browser'
import { financialMonth } from '../domain/months.ts'
import type { FinancialMonth } from '../domain/types.ts'
import { MonthSwitcher } from '../shell/month-switcher.tsx'

const render = (month: FinancialMonth) => {
  const onMonthChange = vi.fn()
  const container = document.createElement('div')
  document.body.append(container)
  const root = createRoot(container)
  root.render(<MonthSwitcher month={month} onMonthChange={onMonthChange} />)
  onTestFinished(() => {
    root.unmount()
    container.remove()
  })
  return onMonthChange
}

test('names the month and moves to the one before and after, across the year', async () => {
  const onMonthChange = render(financialMonth('2026-12', 1))
  const group = page.getByRole('group', { name: 'Mês' })
  await expect.element(group).toHaveTextContent('Dezembro de 2026')
  await expect.element(group).not.toHaveTextContent(' a ')
  await page.getByRole('button', { name: 'Próximo mês' }).click()
  await page.getByRole('button', { name: 'Mês anterior' }).click()
  expect(onMonthChange.mock.calls).toEqual([['2027-01'], ['2026-11']])
})

test('shows the days of a month that does not start on day 1', async () => {
  render(financialMonth('2026-12', 5))
  await expect
    .element(page.getByRole('group', { name: 'Mês' }))
    .toHaveTextContent('5 de dez. a 4 de jan.')
})
