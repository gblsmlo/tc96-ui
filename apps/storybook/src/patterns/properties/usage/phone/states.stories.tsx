import { properties as ptBRPropertyLabels } from '@tc96/locales/pt-BR/patterns/properties'
import { PhoneProperty } from '@tc96/patterns'
import { useState } from 'react'
import ptBRCountryNames from 'react-phone-number-input/locale/pt-BR.json'
import { fn } from 'storybook/test'
import preview from '../../../../../.storybook/preview'
import { PhoneCanvas, phoneControls } from './phone-fixtures'

const meta = preview.meta({
  args: {
    ariaLabel: 'Telefones',
    countryNames: ptBRCountryNames,
    labels: ptBRPropertyLabels.phone,
    onValueChange: fn(),
    placeholder: 'Sem telefone',
    sortLocale: 'pt-BR',
    value: ['+5511987654321', '+351912345678'],
  },
  component: PhoneProperty,
  decorators: [PhoneCanvas],
  parameters: { controls: phoneControls },
  render: function Render({ onValueChange, ...args }) {
    const [value, setValue] = useState(args.value)
    return (
      <PhoneProperty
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
  title: 'Patterns/Properties/PhoneProperty/States',
})

/** No number yet; the add button carries the placeholder. */
export const Empty = meta.story({ args: { value: [] } })

/** The numbers with no way to add or remove. */
export const ReadOnly = meta.story({ args: { readOnly: true } })

/** The add and remove buttons are off. */
export const Disabled = meta.story({ args: { disabled: true } })
