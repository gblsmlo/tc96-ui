import { properties as ptBRPropertyLabels } from '@tc96/locales/pt-BR/patterns/properties'
import { EmailProperty } from '@tc96/patterns'
import { useState } from 'react'
import { fn } from 'storybook/test'
import preview from '../../../../../.storybook/preview'
import { EmailCanvas, emailControls } from './email-fixtures'

const meta = preview.meta({
  args: {
    ariaLabel: 'E-mails',
    labels: ptBRPropertyLabels.email,
    onValueChange: fn(),
    placeholder: 'Sem e-mail',
    value: ['ana.souza@example.com', 'bruno.lima@example.com'],
  },
  component: EmailProperty,
  decorators: [EmailCanvas],
  parameters: { controls: emailControls },
  render: function Render({ onValueChange, ...args }) {
    const [value, setValue] = useState(args.value)
    return (
      <EmailProperty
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
  title: 'Patterns/Properties/EmailProperty/States',
})

/** No address yet; the add button carries the placeholder. */
export const Empty = meta.story({ args: { value: [] } })

/** The addresses with no way to add or remove. */
export const ReadOnly = meta.story({ args: { readOnly: true } })

/** The add and remove buttons are off. */
export const Disabled = meta.story({ args: { disabled: true } })
