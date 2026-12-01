import { expect, screen, userEvent, waitFor, within } from 'storybook/test'

const labelPattern = (label: string) => new RegExp(`^${label}(: |$)`)

export const dialogNamed = (name: string) =>
  screen.findByRole('dialog', { name })

export const submitOf = (dialog: HTMLElement, name: string) =>
  within(dialog).getByRole('button', { name })

export const selectOf = (dialog: HTMLElement, label: string) =>
  within(dialog).getByRole('combobox', { name: labelPattern(label) })

export const dateOf = (dialog: HTMLElement, label: string) =>
  within(dialog).getByRole('button', { name: labelPattern(label) })

export const textOf = (dialog: HTMLElement, label: string) =>
  within(dialog).getByRole<HTMLInputElement>('textbox', { name: label })

export async function choose(
  dialog: HTMLElement,
  label: string,
  option: string,
) {
  await userEvent.click(selectOf(dialog, label))
  await userEvent.click(await screen.findByRole('option', { name: option }))
  await waitFor(() =>
    expect(screen.queryByRole('option', { name: option })).toBeNull(),
  )
}

export async function typeInto(
  dialog: HTMLElement,
  label: string,
  text: string,
) {
  const input = textOf(dialog, label)
  await userEvent.click(input)
  await userEvent.clear(input)
  await userEvent.type(input, `${text}{Enter}`)
}

export async function closed() {
  await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull())
}

export async function typeText(
  dialog: HTMLElement,
  label: string,
  text: string,
) {
  const input = textOf(dialog, label)
  await userEvent.click(input)
  await userEvent.type(input, text)
}

export async function pressModEnter(dialog: HTMLElement, label: string) {
  await userEvent.click(textOf(dialog, label))
  await userEvent.keyboard('{Control>}{Enter}{/Control}')
}

export const elapsed = (milliseconds: number) => {
  const end = performance.now() + milliseconds
  return waitFor(
    () => {
      if (performance.now() < end) throw new Error('Waiting for the debounce')
    },
    { interval: 20, timeout: milliseconds + 2000 },
  )
}

export async function pickDay(trigger: HTMLElement, day: RegExp) {
  await userEvent.click(trigger)
  await userEvent.click(await screen.findByRole('button', { name: day }))
}

export async function pickDayOfPreviousMonth(
  trigger: HTMLElement,
  day: RegExp,
) {
  await userEvent.click(trigger)
  await userEvent.click(
    await screen.findByRole('button', { name: /mês anterior/i }),
  )
  await userEvent.click(await screen.findByRole('button', { name: day }))
}

export const clearDate = () =>
  screen.findByRole('button', { name: 'Limpar data' })

export async function optionsOf(dialog: HTMLElement, label: string) {
  await userEvent.click(selectOf(dialog, label))
  const options = (await screen.findAllByRole('option')).map(
    (option) => option.textContent,
  )
  await userEvent.keyboard('{Escape}')
  await waitFor(() => expect(screen.queryByRole('listbox')).toBeNull())
  return options
}

export const fieldOf = (dialog: HTMLElement, label: string) =>
  within(dialog).getByRole('group', { name: label })

export const divisionOf = async (dialog: HTMLElement) =>
  within(
    await within(dialog).findByRole('region', { name: 'Divisão do alvará' }),
  )

export const legalFieldLabels = [
  'Caso ou processo',
  'Contrato',
  'Tipo de honorário',
  'Centro de custo',
  'Número do alvará',
  'Sucumbência',
] as const

export async function expectNoLegalFields(dialog: HTMLElement) {
  for (const label of legalFieldLabels)
    await expect(
      within(dialog).queryByRole('group', { name: label }),
    ).toBeNull()
  await expect(within(dialog).queryByText(/alvará/i)).toBeNull()
  await expect(
    within(dialog).queryByRole('region', { name: 'Divisão do alvará' }),
  ).toBeNull()
}

export const divisionRegion = (dialog: HTMLElement) =>
  within(dialog).findByRole('region', { name: 'Divisão do alvará' })
