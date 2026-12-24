import {
  PeopleProperty,
  type PeoplePropertyProps,
  type PersonPropertyOption,
} from '@tc96/patterns'
import { useState } from 'react'
import { expect, fn, screen, userEvent, waitFor } from 'storybook/test'
import preview from '../../../../../.storybook/preview'
import { ptBRPropertyLabels } from '../../properties-labels'
import { PeopleCanvas } from './people-fixtures'

const bruno: PersonPropertyOption = { label: 'Bruno Lima', value: 'person-1' }
const ana: PersonPropertyOption = { label: 'Ana Souza', value: 'person-2' }

function Participants({
  action,
  value: initialValue,
  ...props
}: Readonly<PeoplePropertyProps>) {
  const [value, setValue] = useState(initialValue)

  return (
    <PeopleProperty
      {...props}
      action={(next, context) => {
        action?.(next, context)
        setValue(next)
      }}
      value={value}
    />
  )
}

const meta = preview.meta({
  args: {
    action: fn(),
    ariaLabel: 'Participantes da tarefa',
    labels: ptBRPropertyLabels.people,
    options: [bruno, ana],
    placeholder: 'Adicionar pessoa',
    value: ['person-1'],
  },
  component: PeopleProperty,
  decorators: [PeopleCanvas],
  render: (args) => <Participants {...args} />,
  tags: ['!autodocs'],
  title: 'Patterns/Properties/PeopleProperty/Behaviors',
})

export const EachChangeReportsThePersonAddedOrRemoved = meta.story({
  play: async ({ args, canvas }) => {
    await userEvent.click(
      canvas.getByRole('button', { name: 'Adicionar pessoa' }),
    )
    await userEvent.click(
      await screen.findByRole('option', { name: /Ana Souza/ }),
    )
    await userEvent.keyboard('{Escape}')
    await waitFor(() => expect(screen.queryByRole('listbox')).toBeNull())
    await userEvent.click(
      canvas.getByRole('button', { name: 'Remover Bruno Lima' }),
    )

    await expect(args.action).toHaveBeenCalledTimes(2)
    await expect(args.action).toHaveBeenNthCalledWith(
      1,
      ['person-1', 'person-2'],
      { added: ana, previousValue: ['person-1'], removed: null },
    )
    await expect(args.action).toHaveBeenNthCalledWith(2, ['person-2'], {
      added: null,
      previousValue: ['person-1', 'person-2'],
      removed: bruno,
    })
  },
})

export const StackOpensTheList = meta.story({
  args: { display: 'stack' },
  play: async ({ args, canvas }) => {
    await userEvent.click(
      canvas.getByRole('button', { name: /^Participantes da tarefa: / }),
    )
    await userEvent.click(
      await screen.findByRole('option', { name: /Ana Souza/ }),
    )
    await userEvent.keyboard('{Escape}')
    await waitFor(() => expect(screen.queryByRole('listbox')).toBeNull())

    await expect(args.action).toHaveBeenCalledOnce()
    await expect(args.action).toHaveBeenCalledWith(['person-1', 'person-2'], {
      added: ana,
      previousValue: ['person-1'],
      removed: null,
    })
  },
})
