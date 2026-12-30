import { properties as ptBRPropertyLabels } from '@tc96/locales/pt-BR/patterns/properties'
import { PeopleProperty } from '@tc96/patterns'
import { useState } from 'react'
import { fn } from 'storybook/test'
import preview from '../../../../../.storybook/preview'
import { peopleOptions } from './people-data'
import { PeopleCanvas, peopleControls } from './people-fixtures'

const meta = preview.meta({
  args: {
    ariaLabel: 'Participantes',
    labels: ptBRPropertyLabels.people,
    onValueChange: fn(),
    options: peopleOptions,
    placeholder: 'Adicionar pessoa',
    value: ['person-1'],
  },
  component: PeopleProperty,
  decorators: [PeopleCanvas],
  parameters: { controls: peopleControls },
  render: function Render({ onValueChange, ...args }) {
    const [value, setValue] = useState(args.value)
    return (
      <PeopleProperty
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
  title: 'Patterns/Properties/PeopleProperty/Variants',
})

/** The chips inside a framed field. */
export const Badge = meta.story({ args: { variant: 'badge' } })
