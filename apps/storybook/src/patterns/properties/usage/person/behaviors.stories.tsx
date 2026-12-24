import { PersonProperty, type PersonPropertyOption } from '@tc96/patterns'
import { expect, fn, screen, userEvent, waitFor } from 'storybook/test'
import preview from '../../../../../.storybook/preview'
import { PersonCanvas } from './person-fixtures'

const options: PersonPropertyOption[] = [
  { label: 'Gabriel Melo', supportingLabel: 'Dono', value: 'gabriel' },
  { label: 'Ana Souza', value: 'ana' },
]

const meta = preview.meta({
  args: {
    action: fn(),
    ariaLabel: 'Responsável',
    options,
    placeholder: 'Sem responsável',
    value: 'gabriel',
  },
  component: PersonProperty,
  decorators: [PersonCanvas],
  tags: ['!autodocs'],
  title: 'Patterns/Properties/PersonProperty/Behaviors',
})

export const PickingAPersonReportsThemAndThePrevious = meta.story({
  play: async ({ args, canvas }) => {
    await userEvent.click(
      canvas.getByRole('combobox', { name: 'Responsável: Gabriel Melo' }),
    )
    await userEvent.click(
      await screen.findByRole('option', { name: 'Ana Souza' }),
    )
    await waitFor(() => expect(screen.queryByRole('listbox')).toBeNull())

    await expect(args.action).toHaveBeenCalledOnce()
    await expect(args.action).toHaveBeenCalledWith('ana', {
      option: options[1],
      previousValue: 'gabriel',
    })
  },
})
