import { PhoneInput } from '@tc96/patterns/properties/display/phone-input/phone-input'
import { useState } from 'react'
import ptBRCountryNames from 'react-phone-number-input/locale/pt-BR.json'
import { fn } from 'storybook/test'
import { properties as ptBRPropertyLabels } from '@tc96/locales/pt-BR/patterns/properties'
import preview from '../../../../../.storybook/preview'
import { PhoneInputCanvas, phoneInputControls } from './phone-input-fixtures'

const meta = preview.meta({
  args: {
    ariaLabel: 'Telefone',
    countryNames: ptBRCountryNames,
    labels: ptBRPropertyLabels.phoneInput,
    onValueChange: fn(),
    sortLocale: 'pt-BR',
    value: '+5511987654321',
  },
  component: PhoneInput,
  decorators: [PhoneInputCanvas],
  parameters: { controls: phoneInputControls },
  render: function Render({ onValueChange, ...args }) {
    const [value, setValue] = useState(args.value)
    return (
      <PhoneInput
        {...args}
        onValueChange={(next) => {
          setValue(next)
          onValueChange?.(next)
        }}
        value={value}
      />
    )
  },
  tags: ['!autodocs'],
  title: 'Patterns/Properties/PhoneInput/States',
})

/** The number was refused; only the number field is marked. */
export const Invalid = meta.story({
  args: { invalid: true, value: '+55119876' },
})

/** The number can be read and copied, not changed. */
export const ReadOnly = meta.story({ args: { readOnly: true } })

/** Neither the country nor the number takes input. */
export const Disabled = meta.story({ args: { disabled: true } })
