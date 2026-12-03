import { expect } from 'storybook/test'

export async function expectAmountsShareOneEdge(canvasElement: HTMLElement) {
  const amounts = [
    ...canvasElement.querySelectorAll<HTMLElement>(
      '[data-slot="record-group-finance-amount"]',
    ),
  ]

  await expect(amounts.length).toBeGreaterThan(1)

  const [first] = amounts
  const edge = first?.getBoundingClientRect().right ?? 0
  for (const amount of amounts) {
    await expect(Math.abs(amount.getBoundingClientRect().right - edge)).toBe(0)
  }

  for (const trailing of canvasElement.querySelectorAll<HTMLElement>(
    '[data-slot="record-group-item-trailing"]',
  )) {
    await expect(trailing.scrollWidth).toBeLessThanOrEqual(trailing.clientWidth)
  }
}
