import { SelectProperty, ptBRPropertyLabels } from '@tc96/patterns'
import { ptBRVocabularyLabels } from '@tc96/primitives/lib/vocabulary'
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
  title: 'Patterns/Properties/SelectProperty/States',
})

/** Nothing chosen yet; the placeholder stands in. */
export const Empty = meta.story({ args: { value: null } })

/** The value with no list to open. */
export const ReadOnly = meta.story({ args: { readOnly: true } })

/** The list does not open. */
export const Disabled = meta.story({ args: { disabled: true } })
