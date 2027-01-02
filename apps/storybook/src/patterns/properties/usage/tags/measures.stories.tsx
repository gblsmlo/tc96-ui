import { TagsProperty } from '@tc96/patterns'
import { expect, screen, userEvent } from 'storybook/test'
import preview from '../../../../../.storybook/preview'
import { expectOptionCutAt288Pixels } from '../../../../test-utils/property-list'
import { TagsCanvas } from './tags-fixtures'

const longLabel =
  'Processo de conhecimento com pedido de tutela antecipada e de indenização'

const meta = preview.meta({
  component: TagsProperty,
  decorators: [TagsCanvas],
  tags: ['!autodocs', '!dev', '!manifest'],
  title: 'Patterns/Properties/TagsProperty/Measures',
})

export const LongOptionIsCutAt288Pixels = meta.story({
  render: () => (
    <TagsProperty
      ariaLabel="Tags da tarefa"
      onValueChange={() => undefined}
      options={[
        { label: 'Retorno', value: 'return' },
        { label: longLabel, value: 'long' },
      ]}
      placeholder="Adicionar uma tag"
      value={['return']}
    />
  ),
  play: async ({ canvas }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Adicionar tag' }))
    await expectOptionCutAt288Pixels(longLabel, 'Retorno')
  },
})

export const ListOfATriggerWiderThanTheWindowStaysInside = meta.story({
  render: () => (
    <TagsProperty
      ariaLabel="Tags da tarefa"
      display="summary"
      onValueChange={() => undefined}
      options={[
        { label: longLabel, value: 'long' },
        { label: `${longLabel} e de custas`, value: 'longer' },
        { label: `${longLabel} e de honorários`, value: 'longest' },
      ]}
      value={['long', 'longer', 'longest']}
      variant="badge"
    />
  ),
  play: async ({ canvas }) => {
    const trigger = canvas.getByRole('button')
    await expect(trigger.offsetWidth).toBeGreaterThan(window.innerWidth)

    await userEvent.click(trigger)
    const list = await screen.findByRole('listbox')
    const surface = list.closest<HTMLElement>('[data-slot=combobox-positioner]')

    await expect(surface?.offsetWidth).toBe(window.innerWidth - 32)
  },
})
