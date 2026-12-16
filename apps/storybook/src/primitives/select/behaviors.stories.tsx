import type { Meta, StoryObj } from '@storybook/react-vite'
import { Button } from '@tc96/primitives/button'
import { Select } from '@tc96/primitives/select'
import { expect, fireEvent, fn, screen, waitFor, within } from 'storybook/test'
import { esperarIndicadorADireita } from '../../test-utils/property-surface'
import {
  ComposedSelect,
  disabledOptionArgs,
  FieldSelect,
  multipleSelectedArgs,
  ProjectForm,
  renderSelect,
  SelectCanvas,
  type SelectStoryArgs,
  selectArgs,
  selectControlArgs,
  selectedArgs,
  selectSizeNames,
} from './select-fixtures.tsx'

type BehaviorArgs = SelectStoryArgs & {
  onSubmit?: (framework: FormDataEntryValue | null) => void
}

const meta = {
  title: 'Primitives/Select/Behaviors',
  component: Select,
  tags: ['!autodocs'],
  args: selectArgs,
  decorators: [SelectCanvas],
  render: renderSelect,
} satisfies Meta<BehaviorArgs>

export default meta

type Story = StoryObj<BehaviorArgs>

type PlayContext = Parameters<NonNullable<Story['play']>>[0]

const { label } = selectControlArgs

const getTrigger = (canvas: PlayContext['canvas'], name = label) =>
  canvas.getByRole('combobox', { name })

const closeList = async ({ userEvent }: Pick<PlayContext, 'userEvent'>) => {
  await userEvent.keyboard('{Escape}')
  await waitFor(() => expect(screen.queryByRole('listbox')).toBeNull())
}

const withRoomAround: Story['decorators'] = [
  (Story) => (
    <div className="py-72">
      <Story />
    </div>
  ),
]

export const OpensFromTrigger: Story = {
  args: { onOpenChange: fn() },
  play: async ({ args, canvas, userEvent }) => {
    const trigger = getTrigger(canvas)
    await expect(trigger).toHaveAttribute('aria-expanded', 'false')
    await userEvent.click(trigger)
    await screen.findByRole('listbox')
    await expect(trigger).toHaveAttribute('aria-expanded', 'true')
    await expect(args.onOpenChange).toHaveBeenCalledWith(
      true,
      expect.objectContaining({ reason: 'trigger-press' }),
    )
    await closeList({ userEvent })
  },
}

export const OpensBelowTrigger: Story = {
  decorators: withRoomAround,
  play: async ({ canvas, userEvent }) => {
    const trigger = getTrigger(canvas)
    await userEvent.click(trigger)
    const listbox = await screen.findByRole('listbox')
    const positioner = listbox.closest<HTMLElement>(
      '[data-slot="select-positioner"]',
    )
    if (!positioner) throw new Error('The popup has no positioner.')
    await waitFor(() =>
      expect(positioner).toHaveAttribute('data-side', 'bottom'),
    )
    await expect(positioner).toHaveAttribute('data-align', 'start')
    await expect(positioner.getBoundingClientRect().top).toBeGreaterThanOrEqual(
      trigger.getBoundingClientRect().bottom,
    )
    await closeList({ userEvent })
  },
}

export const OpensAboveTriggerWhenSideIsTop: Story = {
  args: { side: 'top' },
  decorators: withRoomAround,
  play: async ({ canvas, userEvent }) => {
    const trigger = getTrigger(canvas)
    await userEvent.click(trigger)
    const listbox = await screen.findByRole('listbox')
    const positioner = listbox.closest<HTMLElement>(
      '[data-slot="select-positioner"]',
    )
    if (!positioner) throw new Error('The popup has no positioner.')
    await waitFor(() => expect(positioner).toHaveAttribute('data-side', 'top'))
    await expect(positioner.getBoundingClientRect().bottom).toBeLessThanOrEqual(
      trigger.getBoundingClientRect().top,
    )
    await closeList({ userEvent })
  },
}

export const SelectsOnClick: Story = {
  args: { ...selectedArgs, onValueChange: fn() },
  play: async ({ args, canvas, userEvent }) => {
    const trigger = getTrigger(canvas)
    await expect(trigger).toHaveTextContent('Next.js')
    await userEvent.click(trigger)
    await userEvent.click(await screen.findByRole('option', { name: 'Vite' }))
    await waitFor(() => expect(trigger).toHaveTextContent('Vite'))
    await expect(args.onValueChange).toHaveBeenCalledWith(
      'vite',
      expect.objectContaining({ reason: 'item-press' }),
    )
    await waitFor(() => expect(screen.queryByRole('listbox')).toBeNull())
  },
}

export const ShowsCheckOnTheRight: Story = {
  args: selectedArgs,
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(getTrigger(canvas))
    const option = await screen.findByRole('option', { name: 'Next.js' })
    await expect(option).toHaveAttribute('aria-selected', 'true')
    await esperarIndicadorADireita(option)
    await expect(
      screen.getByRole('option', { name: 'Vite' }).querySelector('svg'),
    ).toBeNull()
    await closeList({ userEvent })
  },
}

export const SelectsWithKeyboard: Story = {
  args: { ...selectedArgs, onValueChange: fn() },
  play: async ({ args, canvas, userEvent }) => {
    const trigger = getTrigger(canvas)
    trigger.focus()
    await expect(trigger).toHaveFocus()
    await userEvent.keyboard('{ArrowDown}')
    await screen.findByRole('listbox')
    await waitFor(() =>
      expect(screen.getByRole('option', { name: 'Next.js' })).toHaveFocus(),
    )
    await userEvent.keyboard('{ArrowDown}')
    await waitFor(() =>
      expect(screen.getByRole('option', { name: 'Vite' })).toHaveAttribute(
        'data-highlighted',
      ),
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
}

export const ClosesOnEscape: Story = {
  args: { ...selectedArgs, onOpenChange: fn(), onValueChange: fn() },
  play: async ({ args, canvas, userEvent }) => {
    const trigger = getTrigger(canvas)
    await userEvent.click(trigger)
    await screen.findByRole('listbox')
    await closeList({ userEvent })
    await expect(args.onOpenChange).toHaveBeenLastCalledWith(
      false,
      expect.objectContaining({ reason: 'escape-key' }),
    )
    await expect(args.onValueChange).not.toHaveBeenCalled()
    await expect(trigger).toHaveTextContent('Next.js')
    await waitFor(() => expect(trigger).toHaveFocus())
  },
}

export const ClosesOnOutsidePress: Story = {
  args: { ...selectedArgs, onOpenChange: fn(), onValueChange: fn() },
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(getTrigger(canvas))
    await screen.findByRole('listbox')
    await userEvent.click(document.body)
    await waitFor(() => expect(screen.queryByRole('listbox')).toBeNull())
    await expect(args.onOpenChange).toHaveBeenCalledWith(
      false,
      expect.objectContaining({ reason: 'outside-press' }),
    )
    await expect(args.onValueChange).not.toHaveBeenCalled()
  },
}

export const MultipleStaysOpen: Story = {
  args: multipleSelectedArgs,
  play: async ({ canvas, userEvent }) => {
    const trigger = getTrigger(canvas)
    await userEvent.click(trigger)
    await userEvent.click(await screen.findByRole('option', { name: 'Astro' }))
    await new Promise((resolve) => setTimeout(resolve, 300))
    await expect(trigger).toHaveAttribute('aria-expanded', 'true')
    await expect(screen.getByRole('listbox')).toBeVisible()
    await closeList({ userEvent })
  },
}

export const MultipleValueIsArray: Story = {
  args: { ...multipleSelectedArgs, onValueChange: fn() },
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(getTrigger(canvas))
    await userEvent.click(await screen.findByRole('option', { name: 'Astro' }))
    await expect(args.onValueChange).toHaveBeenLastCalledWith(
      ['next', 'vite', 'astro'],
      expect.anything(),
    )
    await userEvent.click(screen.getByRole('option', { name: 'Next.js' }))
    await expect(args.onValueChange).toHaveBeenLastCalledWith(
      ['vite', 'astro'],
      expect.anything(),
    )
    await closeList({ userEvent })
  },
}

export const MultipleIsAnnounced: Story = {
  args: multipleSelectedArgs,
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(getTrigger(canvas))
    const listbox = await screen.findByRole('listbox')
    await expect(listbox).toHaveAttribute('aria-multiselectable', 'true')
    await expect(screen.getByRole('option', { name: 'Vite' })).toHaveAttribute(
      'aria-selected',
      'true',
    )
    await closeList({ userEvent })
  },
}

export const AlignsItemWithTrigger: Story = {
  args: { ...selectedArgs, alignItemWithTrigger: true },
  play: async ({ canvas, userEvent }) => {
    const trigger = getTrigger(canvas)
    await userEvent.click(trigger)
    const option = await screen.findByRole('option', { name: 'Next.js' })
    const positioner = option.closest('[data-slot="select-positioner"]')
    await waitFor(() => expect(positioner).toHaveAttribute('data-side', 'none'))
    await waitFor(() => {
      const optionBox = option.getBoundingClientRect()
      const triggerBox = trigger.getBoundingClientRect()
      expect(optionBox.top).toBeLessThan(triggerBox.bottom)
      expect(optionBox.bottom).toBeGreaterThan(triggerBox.top)
    })
    await closeList({ userEvent })
  },
}

export const DisabledStaysClosed: Story = {
  args: { disabled: true, onOpenChange: fn() },
  play: async ({ args, canvas }) => {
    await fireEvent.click(getTrigger(canvas))
    await expect(screen.queryByRole('listbox')).toBeNull()
    await expect(args.onOpenChange).not.toHaveBeenCalled()
  },
}

export const DisabledTakesNoFocus: Story = {
  args: { disabled: true },
  decorators: [
    (Story) => (
      <div className="flex flex-col gap-3">
        <Button>Before</Button>
        <Story />
      </div>
    ),
  ],
  play: async ({ canvas, userEvent }) => {
    const before = canvas.getByRole('button', { name: 'Before' })
    before.focus()
    await expect(before).toHaveFocus()
    await userEvent.tab()
    await expect(getTrigger(canvas)).not.toHaveFocus()
  },
}

export const LabelFocusesTrigger: Story = {
  args: { onOpenChange: fn() },
  play: async ({ args, canvas, userEvent }) => {
    const trigger = getTrigger(canvas)
    await userEvent.click(canvas.getByText(label))
    await waitFor(() => expect(trigger).toHaveFocus())
    await expect(screen.queryByRole('listbox')).toBeNull()
    await expect(args.onOpenChange).not.toHaveBeenCalled()
  },
}

export const TabFocusesTriggerVisibly: Story = {
  play: async ({ canvas, userEvent }) => {
    const trigger = getTrigger(canvas)
    await expect(trigger).not.toHaveFocus()
    await userEvent.tab()
    await expect(trigger).toHaveFocus()
    await expect(trigger.matches(':focus-visible')).toBe(true)
  },
}

export const HighlightsOptionUnderPointer: Story = {
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(getTrigger(canvas))
    const vite = await screen.findByRole('option', { name: 'Vite' })
    await userEvent.hover(vite)
    await waitFor(() => expect(vite).toHaveAttribute('data-highlighted'))
    await expect(
      screen.getByRole('option', { name: 'Next.js' }),
    ).not.toHaveAttribute('data-highlighted')
    await closeList({ userEvent })
  },
}

export const TypeaheadHighlightsMatchingOption: Story = {
  play: async ({ canvas, userEvent }) => {
    const trigger = getTrigger(canvas)
    trigger.focus()
    await expect(trigger).toHaveFocus()
    await userEvent.keyboard('{ArrowDown}')
    await waitFor(() =>
      expect(screen.getByRole('option', { name: 'Next.js' })).toHaveFocus(),
    )
    await userEvent.keyboard('f')
    await waitFor(() =>
      expect(screen.getByRole('option', { name: 'Fastify' })).toHaveAttribute(
        'data-highlighted',
      ),
    )
    await expect(
      screen.getByRole('option', { name: 'Next.js' }),
    ).not.toHaveAttribute('data-highlighted')
    await closeList({ userEvent })
  },
}

export const DisabledOptionIgnoresEnter: Story = {
  args: { ...disabledOptionArgs, onValueChange: fn() },
  play: async ({ args, canvas, userEvent }) => {
    const trigger = getTrigger(canvas)
    trigger.focus()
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
    await expect(args.onValueChange).not.toHaveBeenCalled()
    await expect(screen.getByRole('listbox')).toBeVisible()
    await closeList({ userEvent })
  },
}

export const DisabledOptionIgnoresClicks: Story = {
  args: { ...disabledOptionArgs, onValueChange: fn() },
  play: async ({ args, canvas, userEvent }) => {
    const trigger = getTrigger(canvas)
    await userEvent.click(trigger)
    const option = await screen.findByRole('option', { name: 'Vite' })
    await fireEvent.click(option)
    await expect(args.onValueChange).not.toHaveBeenCalled()
    await expect(screen.getByRole('listbox')).toBeVisible()
    await expect(trigger).toHaveTextContent(selectControlArgs.placeholder)
    await closeList({ userEvent })
  },
}

export const GroupLabelNamesItsGroup: Story = {
  args: { groups: true },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(getTrigger(canvas))
    const group = await screen.findByRole('group', { name: 'Frontend' })
    await expect(
      within(group).getByRole('option', { name: 'Next.js' }),
    ).toBeVisible()
    await expect(
      within(group).queryByRole('option', { name: 'Express' }),
    ).toBeNull()
    await closeList({ userEvent })
  },
}

export const NamedByFieldLabel: Story = {
  render: () => <FieldSelect />,
  play: async ({ canvas }) => {
    await expect(getTrigger(canvas)).toHaveAccessibleDescription(
      'The stack the new project starts from.',
    )
  },
}

export const RequiredBlocksSubmit: Story = {
  args: { onSubmit: fn() },
  render: ({ onSubmit }) => <ProjectForm onSubmit={onSubmit} />,
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(
      canvas.getByRole('button', { name: 'Create project' }),
    )
    await expect(
      await canvas.findByText('Choose a framework to create the project.'),
    ).toBeVisible()
    await expect(getTrigger(canvas)).toHaveAttribute('aria-invalid', 'true')
    await expect(args.onSubmit).not.toHaveBeenCalled()
  },
}

export const SubmitsItsValue: Story = {
  args: { onSubmit: fn() },
  render: ({ onSubmit }) => <ProjectForm onSubmit={onSubmit} />,
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(getTrigger(canvas))
    await userEvent.click(await screen.findByRole('option', { name: 'Vite' }))
    await waitFor(() => expect(screen.queryByRole('listbox')).toBeNull())
    await userEvent.click(
      canvas.getByRole('button', { name: 'Create project' }),
    )
    await waitFor(() => expect(args.onSubmit).toHaveBeenCalledWith('vite'))
  },
}

export const SizesStepUp: Story = {
  render: () => (
    <div className="flex flex-col gap-3">
      {selectSizeNames.map((size) => (
        <ComposedSelect
          {...selectControlArgs}
          key={size}
          label={`Framework ${size}`}
          size={size}
        />
      ))}
    </div>
  ),
  play: async ({ canvas }) => {
    const [sm = 0, base = 0, lg = 0] = selectSizeNames.map(
      (size) =>
        getTrigger(canvas, `Framework ${size}`).getBoundingClientRect().height,
    )
    await expect(sm).toBeLessThan(base)
    await expect(base).toBeLessThan(lg)
  },
}
