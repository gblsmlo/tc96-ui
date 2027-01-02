import { SelectProperty } from '@tc96/patterns'
import { expect, screen, userEvent, waitFor } from 'storybook/test'
import preview from '../../../../../.storybook/preview'
import { textStartOf } from '../../../../test-utils/edges'
import { expectOptionCutAt288Pixels } from '../../../../test-utils/property-list'
import { SelectCanvas } from './select-fixtures'

const longLabel =
  'Processo de conhecimento com pedido de tutela antecipada e de indenização'

const meta = preview.meta({
  component: SelectProperty,
  decorators: [SelectCanvas],
  tags: ['!autodocs', '!dev', '!manifest'],
  title: 'Patterns/Properties/SelectProperty/Measures',
})

export const SelectedOptionCheckSitsOnTheRight = meta.story({
  render: () => (
    <SelectProperty
      ariaLabel="Tipo"
      onValueChange={() => undefined}
      options={[
        { label: 'Reunião', value: 'meeting' },
        { label: 'Ligação', value: 'call' },
      ]}
      value="call"
    />
  ),
  play: async ({ canvas }) => {
    await userEvent.click(canvas.getByRole('combobox'))
    const option = await screen.findByRole('option', { name: 'Ligação' })
    const check = option.querySelector('svg')
    if (!check) throw new Error('The selected option drew no check.')

    await expect(check.getBoundingClientRect().left).toBeGreaterThan(
      textStartOf(option),
    )

    await userEvent.keyboard('{Escape}')
    await waitFor(() => expect(screen.queryByRole('listbox')).toBeNull())
  },
})

export const LongOptionIsCutAt288Pixels = meta.story({
  render: () => (
    <SelectProperty
      ariaLabel="Tipo"
      onValueChange={() => undefined}
      options={[
        { label: 'Reunião', value: 'meeting' },
        { label: longLabel, value: 'long' },
      ]}
      value="meeting"
    />
  ),
  play: async ({ canvas }) => {
    await userEvent.click(canvas.getByRole('combobox'))
    await expectOptionCutAt288Pixels(longLabel, 'Reunião')
  },
})

export const SearchableLongOptionIsCutAt288Pixels = meta.story({
  render: () => (
    <SelectProperty
      ariaLabel="Tipo"
      onValueChange={() => undefined}
      options={[
        { label: 'Reunião', value: 'meeting' },
        { label: longLabel, value: 'long' },
      ]}
      searchable
      value="meeting"
    />
  ),
  play: async ({ canvas }) => {
    await userEvent.click(canvas.getByRole('combobox'))
    await expectOptionCutAt288Pixels(longLabel, 'Reunião')
  },
})

export const ListIsAsWideAsAWiderTrigger = meta.story({
  render: () => (
    <SelectProperty
      ariaLabel="Tipo"
      className="w-80"
      onValueChange={() => undefined}
      options={[
        { label: 'Reunião', value: 'meeting' },
        { label: longLabel, value: 'long' },
      ]}
      value="meeting"
    />
  ),
  play: async ({ canvas }) => {
    const trigger = canvas.getByRole('combobox')
    await userEvent.click(trigger)
    const list = await screen.findByRole('listbox')

    await expect(trigger.offsetWidth).toBe(320)
    await expect(list.parentElement?.offsetWidth).toBe(320)
    await expect(list.offsetWidth).toBe(list.parentElement?.clientWidth)
  },
})
