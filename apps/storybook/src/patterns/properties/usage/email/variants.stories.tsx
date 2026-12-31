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
  title: 'Patterns/Properties/EmailProperty/Variants',
})

/** Each address on a filled badge. */
export const Badge = meta.story({ args: { variant: 'badge' } })
