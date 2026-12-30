import { type PropertyOption, SelectProperty } from '@tc96/patterns'
import { propertyIcons } from '@tc96/primitives/lib/vocabulary'
import { useState } from 'react'
import { expect, fn, screen, userEvent, waitFor, within } from 'storybook/test'
import preview from '../../../../../.storybook/preview'
import { isIcon } from '../../../../test-utils/is-icon'
import { activityOptions, groupActivities } from './select-data'
import { SelectCanvas } from './select-fixtures'
import { StatefulSelect } from './select-harness'

const options: PropertyOption[] = [
  { label: 'Reunião', value: 'meeting' },
  { label: 'Ligação', value: 'call' },
  { label: 'Outro', value: 'other' },
]

const meta = preview.meta({
  args: {
    ariaLabel: 'Tipo',
    onValueChange: fn(),
    options,
    placeholder: 'Escolher tipo',
    value: 'call',
  },
  component: SelectProperty,
  decorators: [SelectCanvas],
  tags: ['!autodocs'],
  title: 'Patterns/Properties/SelectProperty/Behaviors',
})

const listClosed = () =>
  waitFor(() => expect(screen.queryByRole('listbox')).toBeNull())

const choose = async (trigger: HTMLElement, name: string) => {
  await userEvent.click(trigger)
  await userEvent.click(await screen.findByRole('option', { name }))
  await listClosed()
}

export const PickingAnOptionReportsItAndThePrevious = meta.story({
  args: { action: fn() },
  play: async ({ args, canvas }) => {
    await choose(
      canvas.getByRole('combobox', { name: 'Tipo: Ligação' }),
      'Outro',
    )

    await expect(args.action).toHaveBeenCalledOnce()
    await expect(args.action).toHaveBeenCalledWith('other', {
      previousValue: 'call',
    })
    await expect(args.onValueChange).not.toHaveBeenCalled()
  },
})

export const PickingTheCurrentOptionReportsNothing = meta.story({
  play: async ({ args, canvas }) => {
    await choose(
      canvas.getByRole('combobox', { name: 'Tipo: Ligação' }),
      'Ligação',
    )

    await expect(args.onValueChange).not.toHaveBeenCalled()
  },
})

export const KeyboardOpensTheListAndPicks = meta.story({
  play: async ({ args, canvas }) => {
    await userEvent.tab()
    await expect(
      canvas.getByRole('combobox', { name: 'Tipo: Ligação' }),
    ).toHaveFocus()
    await userEvent.keyboard('{Enter}')
    await screen.findByRole('listbox')
    await userEvent.keyboard('{ArrowDown}{Enter}')
    await listClosed()

    await expect(args.onValueChange).toHaveBeenCalledOnce()
    await expect(args.onValueChange).toHaveBeenCalledWith('other')
  },
})

export const GroupsNameTheirSections = meta.story({
  render: () => (
    <SelectProperty
      allowEmpty
      ariaLabel="Tipo"
      groups={groupActivities(activityOptions)}
      labels={{ emptyOption: 'Sem tipo' }}
      onValueChange={() => undefined}
      value="call"
    />
  ),
  play: async ({ canvas }) => {
    await userEvent.click(
      canvas.getByRole('combobox', { name: 'Tipo: Ligação' }),
    )
    const remote = await screen.findByRole('group', { name: 'Remoto' })

    await expect(
      within(remote)
        .getAllByRole('option')
        .map((option) => option.textContent),
    ).toEqual(['Ligação', 'E-mail'])
    await expect(
      screen.getByRole('option', { name: 'Sem tipo' }).closest('[role=group]'),
    ).toBeNull()

    await userEvent.keyboard('{Escape}')
    await listClosed()
  },
})

export const EmptyOptionReportsNull = meta.story({
  args: { allowEmpty: true, labels: { emptyOption: 'Sem tipo' } },
  play: async ({ args, canvas }) => {
    await choose(
      canvas.getByRole('combobox', { name: 'Tipo: Ligação' }),
      'Sem tipo',
    )

    await expect(args.onValueChange).toHaveBeenCalledOnce()
    await expect(args.onValueChange).toHaveBeenCalledWith(null)
  },
})

export const EmptyOptionBecomesTheValueShown = meta.story({
  render: () => (
    <StatefulSelect
      allowEmpty
      ariaLabel="Tipo"
      initialValue="call"
      labels={{ emptyOption: 'Sem tipo' }}
      options={activityOptions}
    />
  ),
  play: async ({ canvas }) => {
    const trigger = canvas.getByRole('combobox', { name: 'Tipo: Ligação' })
    await choose(trigger, 'Sem tipo')

    await expect(trigger).toHaveAccessibleName('Tipo: Sem tipo')
    await expect(trigger).not.toHaveAttribute('data-empty')
    await expect(
      isIcon(
        trigger.querySelector('[data-slot="property-icon"]'),
        propertyIcons.empty,
      ),
    ).toBe(true)
  },
})

function ValueFromOutside() {
  const [value, setValue] = useState<string | null>(null)

  return (
    <div className="flex items-center gap-2">
      <SelectProperty
        allowEmpty
        ariaLabel="Tipo"
        labels={{ emptyOption: 'Sem tipo' }}
        onValueChange={() => undefined}
        options={options}
        placeholder="Escolher tipo"
        value={value}
      />
      <button onClick={() => setValue('call')} type="button">
        Receber Ligação
      </button>
      <button onClick={() => setValue(null)} type="button">
        Receber vazio
      </button>
    </div>
  )
}

export const EmptyOptionLastsUntilTheValueChangesOutside = meta.story({
  render: () => <ValueFromOutside />,
  play: async ({ canvas }) => {
    const trigger = canvas.getByRole('combobox', { name: 'Tipo' })
    await expect(trigger).toHaveAttribute('data-empty', 'true')

    await choose(trigger, 'Sem tipo')
    await expect(trigger).toHaveAccessibleName('Tipo: Sem tipo')
    await expect(trigger).not.toHaveAttribute('data-empty')

    await userEvent.click(
      canvas.getByRole('button', { name: 'Receber Ligação' }),
    )
    await userEvent.click(canvas.getByRole('button', { name: 'Receber vazio' }))

    await expect(trigger).toHaveAccessibleName('Tipo')
    await expect(trigger).toHaveAttribute('data-empty', 'true')
  },
})

export const SearchNarrowsTheListAndPicks = meta.story({
  args: {
    labels: { empty: 'Nenhum tipo encontrado.', search: 'Buscar tipo' },
    options,
    searchable: true,
  },
  play: async ({ args, canvas }) => {
    const trigger = canvas.getByRole('combobox', { name: 'Tipo: Ligação' })
    await userEvent.click(trigger)
    const search = await screen.findByRole('combobox', { name: 'Buscar tipo' })

    await userEvent.type(search, 'xyz')
    await expect(screen.queryByRole('option')).toBeNull()
    await expect(screen.getByText('Nenhum tipo encontrado.')).toBeVisible()

    await userEvent.clear(search)
    await userEvent.type(search, 'reuniao')
    await expect(
      screen.getAllByRole('option').map((option) => option.textContent),
    ).toEqual(['Reunião'])
    await userEvent.keyboard('{Enter}')
    await listClosed()

    await expect(args.onValueChange).toHaveBeenCalledOnce()
    await expect(args.onValueChange).toHaveBeenCalledWith('meeting')
  },
})
