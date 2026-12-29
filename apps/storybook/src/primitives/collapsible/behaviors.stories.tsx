import { Collapsible } from '@tc96/primitives/collapsible'
import { expect, fireEvent, fn, waitFor } from 'storybook/test'
import preview from '../../../.storybook/preview'
import {
  CollapsibleCanvas,
  Details,
  DetailsInContainers,
  panelText,
  triggerLabel,
} from './collapsible-fixtures.tsx'

const triggerPress = expect.objectContaining({ reason: 'trigger-press' })

const meta = preview.meta({
  title: 'Primitives/Collapsible/Behaviors',
  component: Collapsible,
  tags: ['!autodocs'],
  decorators: [CollapsibleCanvas],
  args: { onOpenChange: fn() },
  render: (args) => <Details {...args} />,
})

export const TogglesOnClick = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    const trigger = canvas.getByRole('button', { name: triggerLabel })
    await expect(canvas.queryByText(panelText)).toBeNull()
    await userEvent.click(trigger)
    await expect(args.onOpenChange).toHaveBeenLastCalledWith(true, triggerPress)
    await expect(trigger).toHaveAttribute('aria-expanded', 'true')
    await waitFor(() => expect(canvas.getByText(panelText)).toBeVisible())
    await userEvent.click(trigger)
    await expect(args.onOpenChange).toHaveBeenLastCalledWith(
      false,
      triggerPress,
    )
    await waitFor(() => expect(canvas.queryByText(panelText)).toBeNull())
    await expect(trigger).toHaveAttribute('aria-expanded', 'false')
  },
})

export const TogglesOnEnter = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    const trigger = canvas.getByRole('button', { name: triggerLabel })
    await userEvent.tab()
    await expect(trigger).toHaveFocus()
    await userEvent.keyboard('{Enter}')
    await expect(args.onOpenChange).toHaveBeenCalledOnce()
    await expect(trigger).toHaveAttribute('aria-expanded', 'true')
  },
})

export const TogglesOnSpace = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    const trigger = canvas.getByRole('button', { name: triggerLabel })
    await userEvent.tab()
    await expect(trigger).toHaveFocus()
    await userEvent.keyboard(' ')
    await expect(args.onOpenChange).toHaveBeenCalledOnce()
    await expect(trigger).toHaveAttribute('aria-expanded', 'true')
  },
})

export const PointsTheTriggerAtItsPanel = meta.story({
  play: async ({ canvas, userEvent }) => {
    const trigger = canvas.getByRole('button', { name: triggerLabel })
    await userEvent.click(trigger)
    const panel = (await canvas.findByText(panelText)).parentElement
    await expect(trigger).toHaveAttribute('aria-controls', panel?.id)
  },
})

export const OpensByDefaultWhenAsked = meta.story({
  args: { defaultOpen: true },
  play: async ({ canvas }) => {
    await expect(
      canvas.getByRole('button', { name: triggerLabel }),
    ).toHaveAttribute('aria-expanded', 'true')
    await expect(canvas.getByText(panelText)).toBeVisible()
  },
})

export const KeepsItsStateWhenControlled = meta.story({
  args: { open: false },
  play: async ({ args, canvas, userEvent }) => {
    const trigger = canvas.getByRole('button', { name: triggerLabel })
    await userEvent.click(trigger)
    await expect(args.onOpenChange).toHaveBeenLastCalledWith(true, triggerPress)
    await expect(canvas.queryByText(panelText)).toBeNull()
    await expect(trigger).toHaveAttribute('aria-expanded', 'false')
  },
})

export const KeepsTheClosedPanelMounted = meta.story({
  render: (args) => <Details {...args} keepMounted />,
  play: async ({ canvas, userEvent }) => {
    const text = canvas.getByText(panelText)
    await expect(text).not.toBeVisible()
    await userEvent.click(canvas.getByRole('button', { name: triggerLabel }))
    await waitFor(() => expect(text).toBeVisible())
    await expect(canvas.getByText(panelText)).toBe(text)
  },
})

export const OpensWhenThePageSearchFindsItsContent = meta.story({
  render: (args) => <Details {...args} hiddenUntilFound />,
  play: async ({ args, canvas }) => {
    const text = canvas.getByText(panelText)
    await expect(text.parentElement).toHaveAttribute('hidden', 'until-found')
    text.dispatchEvent(new Event('beforematch', { bubbles: true }))
    await waitFor(() =>
      expect(args.onOpenChange).toHaveBeenCalledWith(true, expect.anything()),
    )
    await waitFor(() => expect(canvas.getByText(panelText)).toBeVisible())
    await expect(
      canvas.getByRole('button', { name: triggerLabel }),
    ).toHaveAttribute('aria-expanded', 'true')
  },
})

export const GrowsThePanelToFitItsContent = meta.story({
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: triggerLabel }))
    const panel = (await canvas.findByText(panelText))
      .parentElement as HTMLElement
    const heightOf = () => panel.getBoundingClientRect().height
    await waitFor(() => {
      expect(heightOf()).toBeGreaterThan(0)
      expect(heightOf()).toBeCloseTo(panel.scrollHeight, 0)
    })
    await expect(heightOf()).toBeCloseTo(panel.scrollHeight, 0)
  },
})

export const DisabledIgnoresClicks = meta.story({
  args: { disabled: true },
  play: async ({ args, canvas }) => {
    const trigger = canvas.getByRole('button', { name: triggerLabel })
    await expect(trigger).toHaveAttribute('aria-disabled', 'true')
    await fireEvent.click(trigger)
    await expect(canvas.queryByText(panelText)).toBeNull()
    await expect(args.onOpenChange).not.toHaveBeenCalled()
  },
})

export const DisabledIgnoresEnterAndSpace = meta.story({
  args: { disabled: true },
  play: async ({ args, canvas, userEvent }) => {
    const trigger = canvas.getByRole('button', { name: triggerLabel })
    await userEvent.tab()
    await expect(trigger).toHaveFocus()
    await userEvent.keyboard('{Enter}')
    await userEvent.keyboard(' ')
    await expect(args.onOpenChange).not.toHaveBeenCalled()
    await expect(trigger).toHaveAttribute('aria-expanded', 'false')
  },
})

export const CollapsesOnlyInANarrowContainer = meta.story({
  args: { expandedFrom: 'lg' },
  render: (args) => <DetailsInContainers {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const [narrow, wide] = canvas.getAllByText(panelText)
    await expect(narrow).not.toBeVisible()
    await expect(wide).toBeVisible()

    const trigger = canvas.getByRole('button', { name: triggerLabel })
    await expect(trigger).toHaveAttribute('aria-expanded', 'false')
    await userEvent.click(trigger)
    await expect(args.onOpenChange).toHaveBeenLastCalledWith(true, triggerPress)
    await waitFor(() => expect(narrow).toBeVisible())
    await userEvent.click(trigger)
    await waitFor(() => expect(narrow).not.toBeVisible())
    await expect(wide).toBeVisible()
  },
})
