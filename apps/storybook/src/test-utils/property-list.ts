import { expect, screen } from 'storybook/test'

export const expectOptionCutAt288Pixels = async (
  longLabel: string,
  shortLabel: string,
) => {
  const long = await screen.findByRole('option', { name: longLabel })
  const short = screen.getByRole('option', { name: shortLabel })
  const surface = long.closest<HTMLElement>(
    '[data-slot=combobox-positioner], [data-slot=select-popup]',
  )

  await expect(surface?.offsetWidth).toBe(288)
  const text = screen.getByTitle(longLabel)
  await expect(text.scrollWidth).toBeGreaterThan(text.clientWidth)
  await expect(long.offsetHeight).toBe(short.offsetHeight)
}
