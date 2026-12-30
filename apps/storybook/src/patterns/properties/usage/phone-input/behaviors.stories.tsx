import { PhoneInput } from '@tc96/patterns/properties/display/phone-input/phone-input'
import { expect, fn, screen, userEvent, waitFor } from 'storybook/test'
import preview from '../../../../../.storybook/preview'
import { ptBRPropertyLabels } from '../../properties-labels'
import { PhoneInputCanvas } from './phone-input-fixtures'
import { StatefulPhoneInput } from './phone-input-harness'

const PHONE = '+5511987654321'

const meta = preview.meta({
  args: {
    ariaLabel: 'Telefone',
    labels: ptBRPropertyLabels.phoneInput,
    onKeyDown: fn(),
    onValueChange: fn(),
    value: null,
  },
  component: PhoneInput,
  decorators: [PhoneInputCanvas],
  render: (args) => <StatefulPhoneInput {...args} />,
  tags: ['!autodocs'],
  title: 'Patterns/Properties/PhoneInput/Behaviors',
})

const countryListClosed = () =>
  waitFor(() =>
    expect(
      screen.queryByRole('listbox', { name: 'Selecionar país' }),
    ).toBeNull(),
  )

export const TypingReportsE164 = meta.story({
  play: async ({ args, canvas }) => {
    const field = canvas.getByRole('textbox', { name: 'Telefone' })
    await userEvent.type(field, '11987654321')

    await expect(args.onValueChange).toHaveBeenLastCalledWith(PHONE)
    await expect(field).toHaveValue('(11) 98765-4321')
  },
})

export const PickingACountryKeepsTheDigits = meta.story({
  args: { value: PHONE },
  play: async ({ args, canvas }) => {
    await userEvent.click(
      canvas.getByRole('combobox', { name: 'País: Brasil' }),
    )
    await userEvent.type(
      await screen.findByRole('combobox', { name: 'Buscar país' }),
      'Portugal',
    )
    await userEvent.click(
      await screen.findByRole('option', { name: /^Portugal/ }),
    )
    await countryListClosed()

    await expect(args.onValueChange).toHaveBeenCalledOnce()
    await expect(args.onValueChange).toHaveBeenCalledWith('+35111987654321')
    await expect(
      canvas.getByRole('combobox', { name: 'País: Portugal' }),
    ).toBeVisible()
  },
})

export const SearchMatchesTheCallingCode = meta.story({
  play: async ({ args, canvas }) => {
    await userEvent.click(
      canvas.getByRole('combobox', { name: 'País: Brasil' }),
    )
    await userEvent.type(
      await screen.findByRole('combobox', { name: 'Buscar país' }),
      '351',
    )

    await waitFor(() => expect(screen.getAllByRole('option')).toHaveLength(1))
    await expect(
      screen.getByRole('option', { name: 'Portugal +351' }),
    ).toBeInTheDocument()
    await userEvent.keyboard('{Escape}')
    await countryListClosed()
    await expect(args.onValueChange).not.toHaveBeenCalled()
  },
})

export const KeysAreForwardedFromTheNumberOnly = meta.story({
  args: { value: PHONE },
  play: async ({ args, canvas }) => {
    canvas.getByRole('textbox', { name: 'Telefone' }).focus()
    await userEvent.keyboard('{Enter}')
    await expect(args.onKeyDown).toHaveBeenCalledOnce()

    canvas.getByRole('combobox', { name: 'País: Brasil' }).focus()
    await userEvent.keyboard('{Enter}')
    await userEvent.keyboard('{Escape}')
    await countryListClosed()
    await expect(args.onKeyDown).toHaveBeenCalledOnce()
  },
})

export const CountryNamesComeFromTheConsumer = meta.story({
  args: {
    countryNames: { BR: 'Brazil (consumer)', PT: 'Portugal (consumer)' },
    defaultCountry: 'PT',
    sortLocale: 'en-US',
  },
  play: async ({ canvas }) => {
    await userEvent.click(
      canvas.getByRole('combobox', { name: 'País: Portugal (consumer)' }),
    )

    await expect(
      await screen.findByRole('option', { name: /^Brazil \(consumer\)/ }),
    ).toBeInTheDocument()
    await expect(screen.queryByRole('option', { name: /^Brasil/ })).toBeNull()
    await userEvent.keyboard('{Escape}')
    await countryListClosed()
  },
})
