import { properties as ptBRPropertyLabels } from '@tc96/locales/pt-BR/patterns/properties'
import { SelectProperty } from '@tc96/patterns'
import { vocabulary as ptBRVocabularyLabels } from '@tc96/locales/pt-BR/vocabulary'
import { useState } from 'react'
import { fn } from 'storybook/test'
import preview from '../../../../../.storybook/preview'
import { activityOptions } from './select-data'
import { SelectCanvas, selectControls } from './select-fixtures'

const meta = preview.meta({
  args: {
    ariaLabel: ptBRVocabularyLabels.property.type,
    labels: ptBRPropertyLabels.select,
    onValueChange: fn(),
    options: activityOptions,
    placeholder: ptBRVocabularyLabels.property.type,
    value: 'meeting',
  },
  component: SelectProperty,
  decorators: [SelectCanvas],
  parameters: { controls: selectControls },
  render: function Render({ onValueChange, ...args }) {
    const [value, setValue] = useState(args.value)
    return (
      <SelectProperty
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
  title: 'Patterns/Properties/SelectProperty/Variants',
})

/** The value with no fill, for a table cell or a list of details. */
export const Plain = meta.story({ args: { variant: 'plain' } })
