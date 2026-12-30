import {
  AssignedProperty,
  AssignedPropertyBadge,
  PersonProperty,
  PersonPropertyBadge,
} from '@tc96/patterns'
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
  subcomponents: {
    AssignedProperty,
    AssignedPropertyBadge,
    PersonPropertyBadge,
  },
  tags: ['autodocs'],
  title: 'Patterns/Properties/PersonProperty',
})

export const Default = meta.story()
