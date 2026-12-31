import { properties as ptBRPropertyLabels } from '@tc96/locales/pt-BR/patterns/properties'
import { TagsProperty } from '@tc96/patterns'
import { useState } from 'react'
import { fn } from 'storybook/test'
import preview from '../../../../../.storybook/preview'
import { tagOptions } from './tags-data'
import { TagsCanvas, tagsControls } from './tags-fixtures'

const meta = preview.meta({
  args: {
    labels: ptBRPropertyLabels.tags,
    onValueChange: fn(),
    options: tagOptions,
    placeholder: 'Adicionar uma tag',
    value: ['documents', 'urgent'],
  },
  component: TagsProperty,
  decorators: [TagsCanvas],
  parameters: { controls: tagsControls },
  render: function Render({ onValueChange, ...args }) {
    const [value, setValue] = useState(args.value)
    return (
      <TagsProperty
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
  title: 'Patterns/Properties/TagsProperty/States',
})

/** No tag yet; the add button shows its icon and label. */
export const Empty = meta.story({ args: { value: [] } })

/** The tags with no way to add or remove. */
export const ReadOnly = meta.story({ args: { readOnly: true } })

/** The add and remove buttons are off. */
export const Disabled = meta.story({ args: { disabled: true } })
