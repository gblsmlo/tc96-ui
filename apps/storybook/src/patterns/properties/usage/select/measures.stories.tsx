import { SelectProperty } from '@tc96/patterns'
import { expect, screen, userEvent, waitFor } from 'storybook/test'
import preview from '../../../../../.storybook/preview'
import { textStartOf } from '../../../../test-utils/edges'
import { SelectCanvas } from './select-fixtures'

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
