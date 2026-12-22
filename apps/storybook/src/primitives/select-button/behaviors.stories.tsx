import { SelectButton } from '@tc96/primitives/select'
import { expect, fn, screen, waitFor, within } from 'storybook/test'
import preview from '../../../.storybook/preview'
import {
  SelectButtonBeforeNeighbour,
  SelectButtonCanvas,
  SelectButtonCombobox,
  type SelectButtonStoryArgs,
  selectButtonLabel,
  selectButtonPlaceholder,
} from './select-button-fixtures.tsx'

const meta = preview.type<{ args: SelectButtonStoryArgs }>().meta({
  title: 'Primitives/SelectButton/Behaviors',
  component: SelectButton,
  tags: ['!autodocs'],
  decorators: [SelectButtonCanvas],
  args: { onClick: fn() },
  render: (args) => <SelectButtonCombobox {...args} />,
})

export const ShowsTheValuePickedInItsCombobox = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    const trigger = canvas.getByRole('combobox', { name: selectButtonLabel })
    await expect(trigger).toHaveTextContent(selectButtonPlaceholder)
    await userEvent.click(trigger)
    await userEvent.click(await screen.findByRole('option', { name: 'Astro' }))
    await expect(args.onClick).toHaveBeenCalledOnce()
    await waitFor(() => expect(screen.queryByRole('listbox')).toBeNull())
    await waitFor(() => expect(trigger).toHaveTextContent('Astro'))
  },
})

export const MarksTheSelectedOptionAtTheEnd = meta.story({
  args: { selected: 'astro' },
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(
      canvas.getByRole('combobox', { name: selectButtonLabel }),
    )
    await expect(args.onClick).toHaveBeenCalledOnce()
    const option = await screen.findByRole('option', { name: 'Astro' })
    const text = within(option).getByText('Astro')
    await waitFor(() => expect(option.querySelector('svg')).toBeVisible())
    const mark = option.querySelector('svg') as SVGElement
    const gap =
      mark.getBoundingClientRect().left - text.getBoundingClientRect().right
    await userEvent.keyboard('{Escape}')
    await waitFor(() => expect(screen.queryByRole('listbox')).toBeNull())
    await expect(gap).toBeGreaterThanOrEqual(0)
  },
})

export const DisabledIsSkippedByTab = meta.story({
  args: { disabled: true },
  render: (args) => <SelectButtonBeforeNeighbour {...args} />,
  play: async ({ canvas, userEvent }) => {
    const trigger = canvas.getByRole('combobox', { name: selectButtonLabel })
    await expect(trigger).toBeDisabled()
    await userEvent.tab()
    await expect(canvas.getByRole('button', { name: 'Next' })).toHaveFocus()
  },
})
