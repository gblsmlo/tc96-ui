import type { Meta, StoryObj } from '@storybook/react-vite'
import { SelectButton } from '@tc96/primitives/select'
import { expect, screen, waitFor } from 'storybook/test'
import { esperarIndicadorADireita } from '../../../test-utils/property-surface'
import {
  SelectButtonCombobox,
  type SelectButtonStoryArgs,
  SelectCanvas,
  selectControlArgs,
} from '../select-fixtures.tsx'

const meta = {
  title: 'Primitives/Select/SelectButton/Behaviors',
  component: SelectButton,
  tags: ['!autodocs'],
  decorators: [SelectCanvas],
  render: (args) => <SelectButtonCombobox {...args} />,
} satisfies Meta<SelectButtonStoryArgs>

export default meta

type Story = StoryObj<typeof meta>

export const SelectButtonShowsComboboxValue: Story = {
  play: async ({ canvas, userEvent }) => {
    const trigger = canvas.getByRole('combobox', {
      name: selectControlArgs.label,
    })
    await expect(trigger).toHaveTextContent(selectControlArgs.placeholder)
    await userEvent.click(trigger)
    await userEvent.click(await screen.findByRole('option', { name: 'Astro' }))
    await waitFor(() => expect(trigger).toHaveTextContent('Astro'))
    await waitFor(() => expect(screen.queryByRole('listbox')).toBeNull())
  },
}

export const ShowsCheckOnTheRight: Story = {
  args: { defaultValue: 'astro' },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(
      canvas.getByRole('combobox', { name: selectControlArgs.label }),
    )
    await esperarIndicadorADireita(
      await screen.findByRole('option', { name: 'Astro' }),
    )
    await userEvent.keyboard('{Escape}')
    await waitFor(() => expect(screen.queryByRole('listbox')).toBeNull())
  },
}
