import { PersonProperty } from '@tc96/patterns'
import { vocabulary as ptBRVocabularyLabels } from '@tc96/locales/pt-BR/vocabulary'
import { useState } from 'react'
import { fn } from 'storybook/test'
import preview from '../../../../../.storybook/preview'
import { personOptions } from './person-data'
import { PersonCanvas, personControls } from './person-fixtures'

const meta = preview.meta({
  args: {
    ariaLabel: ptBRVocabularyLabels.property.owner,
    onValueChange: fn(),
    options: personOptions,
    placeholder: 'Sem responsável',
    value: 'gabriel',
  },
  component: PersonProperty,
  decorators: [PersonCanvas],
  parameters: { controls: personControls },
  render: function Render({ onValueChange, ...args }) {
    const [value, setValue] = useState(args.value)
    return (
      <PersonProperty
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
  title: 'Patterns/Properties/PersonProperty/Variants',
})

/** The value with no fill, for a table cell or a list of details. */
export const Plain = meta.story({ args: { variant: 'plain' } })
