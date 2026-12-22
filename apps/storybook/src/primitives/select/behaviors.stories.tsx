import { Select } from '@tc96/primitives/select'
import { expect, fn, screen, waitFor, within } from 'storybook/test'
import preview from '../../../.storybook/preview'
import {
  ComposedSelect,
  FieldSelect,
  fieldDescription,
  requiredMessage,
  SelectBeforeNeighbour,
  SelectCanvas,
  SelectInForm,
  SelectSizeColumn,
  type SelectStoryArgs,
  SelectWithRoom,
  selectArgs,
  selectSizes,
} from './select-fixtures.tsx'

const meta = preview.type<{ args: SelectStoryArgs }>().meta({
  title: 'Primitives/Select/Behaviors',
  component: Select,
  tags: ['!autodocs'],
  decorators: [SelectCanvas],
  args: { ...selectArgs, onOpenChange: fn(), onValueChange: fn() },
  render: (args) => <ComposedSelect {...args} />,
})

const { label } = selectArgs

export const OpensOnClick = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    const trigger = canvas.getByRole('combobox', { name: label })
    await userEvent.click(trigger)
    await screen.findByRole('listbox')
    await expect(trigger).toHaveAttribute('aria-expanded', 'true')
    await expect(args.onOpenChange).toHaveBeenCalledWith(
      true,
      expect.objectContaining({ reason: 'trigger-press' }),
    )
    await userEvent.keyboard('{Escape}')
    await waitFor(() => expect(screen.queryByRole('listbox')).toBeNull())
  },
})

export const OpensBelowTheTrigger = meta.story({
  render: (args) => <SelectWithRoom {...args} />,
  play: async ({ canvas, userEvent }) => {
    const trigger = canvas.getByRole('combobox', { name: label })
    await userEvent.click(trigger)
    const listbox = await screen.findByRole('listbox')
    await waitFor(() =>
      expect(listbox.getBoundingClientRect().top).toBeGreaterThanOrEqual(
        trigger.getBoundingClientRect().bottom,
      ),
    )
    const offset =
      listbox.getBoundingClientRect().left -
      trigger.getBoundingClientRect().left
    await userEvent.keyboard('{Escape}')
    await waitFor(() => expect(screen.queryByRole('listbox')).toBeNull())
    await expect(Math.abs(offset)).toBeLessThanOrEqual(8)
  },
})

export const SelectsOnClick = meta.story({
  args: { defaultValue: 'next' },
  play: async ({ args, canvas, userEvent }) => {
    const trigger = canvas.getByRole('combobox', { name: label })
    await expect(trigger).toHaveTextContent('Next.js')
    await userEvent.click(trigger)
    await userEvent.click(await screen.findByRole('option', { name: 'Vite' }))
    await expect(args.onValueChange).toHaveBeenCalledWith(
      'vite',
      expect.objectContaining({ reason: 'item-press' }),
    )
    await waitFor(() => expect(screen.queryByRole('listbox')).toBeNull())
    await expect(trigger).toHaveTextContent('Vite')
  },
})

export const MarksTheSelectedOptionAtTheEnd = meta.story({
  args: { defaultOpen: true, defaultValue: 'next' },
  play: async ({ userEvent }) => {
    const option = await screen.findByRole('option', { name: 'Next.js' })
    await expect(option).toHaveAttribute('aria-selected', 'true')
    const text = within(option).getByText('Next.js')
    await waitFor(() => expect(option.querySelector('svg')).toBeInTheDocument())
    const mark = option.querySelector('svg') as SVGElement
    const gap =
      mark.getBoundingClientRect().left - text.getBoundingClientRect().right
    await expect(
      screen.getByRole('option', { name: 'Vite' }).querySelector('svg'),
    ).toBeNull()
    await userEvent.keyboard('{Escape}')
    await waitFor(() => expect(screen.queryByRole('listbox')).toBeNull())
    await expect(gap).toBeGreaterThanOrEqual(0)
  },
})

export const SelectsWithTheKeyboard = meta.story({
  args: { defaultValue: 'next' },
  play: async ({ args, canvas, userEvent }) => {
    const trigger = canvas.getByRole('combobox', { name: label })
    await userEvent.tab()
    await expect(trigger).toHaveFocus()
    await userEvent.keyboard('{ArrowDown}')
    await waitFor(() =>
      expect(screen.getByRole('option', { name: 'Next.js' })).toHaveFocus(),
    )
    await userEvent.keyboard('{ArrowDown}')
    await waitFor(() =>
      expect(screen.getByRole('option', { name: 'Vite' })).toHaveFocus(),
    )
    await userEvent.keyboard('{Enter}')
    await expect(args.onValueChange).toHaveBeenCalledWith(
      'vite',
      expect.anything(),
    )
    await waitFor(() => expect(screen.queryByRole('listbox')).toBeNull())
    await expect(trigger).toHaveTextContent('Vite')
    await waitFor(() => expect(trigger).toHaveFocus())
  },
})

export const MovesToTheOptionOfTheTypedLetter = meta.story({
  play: async ({ canvas, userEvent }) => {
    await userEvent.tab()
    await expect(canvas.getByRole('combobox', { name: label })).toHaveFocus()
    await userEvent.keyboard('{ArrowDown}')
    await waitFor(() =>
      expect(screen.getByRole('option', { name: 'Next.js' })).toHaveFocus(),
    )
    await userEvent.keyboard('f')
    await waitFor(() =>
      expect(screen.getByRole('option', { name: 'Fastify' })).toHaveFocus(),
    )
    await userEvent.keyboard('{Enter}')
    await waitFor(() => expect(screen.queryByRole('listbox')).toBeNull())
    await expect(
      canvas.getByRole('combobox', { name: label }),
    ).toHaveTextContent('Fastify')
  },
})

export const DisabledOptionIgnoresEnter = meta.story({
  args: { disabledOption: 'Vite' },
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.tab()
    await expect(canvas.getByRole('combobox', { name: label })).toHaveFocus()
    await userEvent.keyboard('{ArrowDown}')
    await waitFor(() =>
      expect(screen.getByRole('option', { name: 'Next.js' })).toHaveFocus(),
    )
    await userEvent.keyboard('{ArrowDown}')
    const disabled = screen.getByRole('option', { name: 'Vite' })
    await waitFor(() => expect(disabled).toHaveFocus())
    await expect(disabled).toHaveAttribute('aria-disabled', 'true')
    await userEvent.keyboard('{Enter}')
    await expect(screen.getByRole('listbox')).toBeVisible()
    await userEvent.keyboard('{Escape}')
    await waitFor(() => expect(screen.queryByRole('listbox')).toBeNull())
    await expect(args.onValueChange).not.toHaveBeenCalled()
  },
})

export const ClosesOnEscape = meta.story({
  args: { defaultValue: 'next' },
  play: async ({ args, canvas, userEvent }) => {
    const trigger = canvas.getByRole('combobox', { name: label })
    await userEvent.click(trigger)
    await screen.findByRole('listbox')
    await userEvent.keyboard('{Escape}')
    await waitFor(() => expect(screen.queryByRole('listbox')).toBeNull())
    await expect(args.onOpenChange).toHaveBeenLastCalledWith(
      false,
      expect.objectContaining({ reason: 'escape-key' }),
    )
    await expect(args.onValueChange).not.toHaveBeenCalled()
    await expect(trigger).toHaveTextContent('Next.js')
    await waitFor(() => expect(trigger).toHaveFocus())
  },
})

export const StaysOpenWhileSeveralArePicked = meta.story({
  args: { defaultValue: ['next', 'vite'], multiple: true },
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('combobox', { name: label }))
    const option = await screen.findByRole('option', { name: 'Astro' })
    await userEvent.click(option)
    await waitFor(() => expect(option).toHaveAttribute('aria-selected', 'true'))
    await expect(args.onOpenChange).toHaveBeenCalledOnce()
    await expect(screen.getByRole('listbox')).toBeVisible()
    await userEvent.keyboard('{Escape}')
    await waitFor(() => expect(screen.queryByRole('listbox')).toBeNull())
  },
})

export const ReportsSeveralValuesAsAList = meta.story({
  args: { defaultValue: ['next', 'vite'], multiple: true },
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('combobox', { name: label }))
    await userEvent.click(await screen.findByRole('option', { name: 'Astro' }))
    await expect(args.onValueChange).toHaveBeenLastCalledWith(
      ['next', 'vite', 'astro'],
      expect.anything(),
    )
    await userEvent.click(screen.getByRole('option', { name: 'Next.js' }))
    await userEvent.keyboard('{Escape}')
    await waitFor(() => expect(screen.queryByRole('listbox')).toBeNull())
    await expect(args.onValueChange).toHaveBeenLastCalledWith(
      ['vite', 'astro'],
      expect.anything(),
    )
  },
})

export const LaysTheSelectedOptionOverTheTrigger = meta.story({
  args: { alignItemWithTrigger: true, defaultValue: 'next' },
  play: async ({ canvas, userEvent }) => {
    const trigger = canvas.getByRole('combobox', { name: label })
    await userEvent.click(trigger)
    const option = await screen.findByRole('option', { name: 'Next.js' })
    await waitFor(() => {
      const optionBox = option.getBoundingClientRect()
      const triggerBox = trigger.getBoundingClientRect()
      expect(optionBox.top).toBeLessThan(triggerBox.bottom)
      expect(optionBox.bottom).toBeGreaterThan(triggerBox.top)
    })
    const optionBox = option.getBoundingClientRect()
    const triggerBox = trigger.getBoundingClientRect()
    await userEvent.keyboard('{Escape}')
    await waitFor(() => expect(screen.queryByRole('listbox')).toBeNull())
    await expect(optionBox.top).toBeLessThan(triggerBox.bottom)
  },
})

export const DisabledIsSkippedByTab = meta.story({
  args: { disabled: true },
  render: (args) => <SelectBeforeNeighbour {...args} />,
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole('combobox', { name: label })).toBeDisabled()
    await userEvent.tab()
    await expect(canvas.getByRole('button', { name: 'Next' })).toHaveFocus()
  },
})

export const FocusesTheTriggerFromTheLabel = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    const trigger = canvas.getByRole('combobox', { name: label })
    await userEvent.click(canvas.getByText(label))
    await expect(screen.queryByRole('listbox')).toBeNull()
    await expect(args.onOpenChange).not.toHaveBeenCalled()
    await waitFor(() => expect(trigger).toHaveFocus())
  },
})

export const TakesItsNameAndDescriptionFromTheField = meta.story({
  render: (args) => <FieldSelect {...args} />,
  play: async ({ canvas }) => {
    await expect(
      canvas.getByRole('combobox', { name: label }),
    ).toHaveAccessibleDescription(fieldDescription)
  },
})

export const BlocksTheSubmitWhileRequiredAndEmpty = meta.story({
  args: { onSubmit: fn(), required: true },
  render: (args) => <SelectInForm {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(
      canvas.getByRole('button', { name: 'Create project' }),
    )
    await expect(await canvas.findByText(requiredMessage)).toBeVisible()
    await expect(canvas.getByRole('combobox', { name: label })).toHaveAttribute(
      'aria-invalid',
      'true',
    )
    await expect(args.onSubmit).not.toHaveBeenCalled()
  },
})

export const SubmitsTheSelectedValue = meta.story({
  args: { onSubmit: fn(), required: true },
  render: (args) => <SelectInForm {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('combobox', { name: label }))
    await userEvent.click(await screen.findByRole('option', { name: 'Vite' }))
    await waitFor(() => expect(screen.queryByRole('listbox')).toBeNull())
    await userEvent.click(
      canvas.getByRole('button', { name: 'Create project' }),
    )
    await waitFor(() => expect(args.onSubmit).toHaveBeenCalledWith('vite'))
  },
})

export const GrowsTallerWithEachSize = meta.story({
  render: (args) => <SelectSizeColumn {...args} />,
  play: async ({ canvas }) => {
    const heights = selectSizes.map(
      (size) =>
        canvas
          .getByRole('combobox', { name: `${label} (${size})` })
          .getBoundingClientRect().height,
    )
    await expect(heights).toEqual([...new Set(heights)].sort((a, b) => a - b))
  },
})
