import { Tooltip } from '@tc96/primitives/tooltip'
import { expect, fn, screen, waitFor } from 'storybook/test'
import preview from '../../../.storybook/preview'
import {
  ComposedTooltip,
  TooltipRoom,
  type TooltipStoryArgs,
  tooltipArgs,
  AnchoredTooltip,
  GroupedTooltips,
  SharedTooltip,
} from './tooltip-fixtures.tsx'

const { text, trigger } = tooltipArgs

const meta = preview.type<{ args: TooltipStoryArgs }>().meta({
  title: 'Primitives/Tooltip/Behaviors',
  component: Tooltip,
  tags: ['!autodocs'],
  decorators: [TooltipRoom],
  args: { ...tooltipArgs, delay: 50, onOpenChange: fn() },
  render: (args) => <ComposedTooltip {...args} />,
})

const reason = (value: string) => expect.objectContaining({ reason: value })

type User = {
  keyboard: (text: string) => Promise<unknown>
  pointer: (input: object) => Promise<unknown>
}

const pointAt = async (user: Pick<User, 'pointer'>, element: Element) => {
  const { height, left, top, width } = element.getBoundingClientRect()
  await user.pointer({
    coords: { clientX: left + width / 2, clientY: top + height / 2 },
    target: element,
  })
}

const pointAway = (user: Pick<User, 'pointer'>) =>
  user.pointer({
    coords: { clientX: innerWidth - 8, clientY: innerHeight - 8 },
    target: document.body,
  })

const findPopup = async (content = text, timeout = 5000) => {
  const node = await screen.findByText(content, {}, { timeout })
  const popup = node.closest('[data-slot="tooltip-popup"]') as HTMLElement
  await waitFor(() => expect(popup).toBeVisible(), { timeout: 5000 })
  await Promise.all(
    popup
      .getAnimations({ subtree: true })
      .map((animation) => animation.finished),
  )
  return popup
}

const closed = (timeout = 5000, content = text) =>
  waitFor(() => expect(screen.queryByText(content)).toBeNull(), { timeout })

const closeTooltip = async (user: Pick<User, 'keyboard'>, content = text) => {
  await user.keyboard('{Escape}')
  await closed(5000, content)
}

const centerOffset = (anchor: DOMRect, box: DOMRect) =>
  Math.abs(box.left + box.width / 2 - (anchor.left + anchor.width / 2))

export const OpensOnHover = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    const button = canvas.getByRole('button', { name: trigger })
    await expect(screen.queryByText(text)).toBeNull()
    await pointAt(userEvent, button)
    const popup = await findPopup()
    await expect(args.onOpenChange).toHaveBeenCalledWith(
      true,
      reason('trigger-hover'),
    )
    await expect(button).toHaveAttribute('data-popup-open')
    await expect(popup).toBeVisible()
    await closeTooltip(userEvent)
  },
})

export const WaitsForItsDelayBeforeOpening = meta.story({
  args: { delay: 1000 },
  play: async ({ canvas, userEvent }) => {
    const button = canvas.getByRole('button', { name: trigger })
    const start = performance.now()
    await pointAt(userEvent, button)
    await findPopup()
    await expect(performance.now() - start).toBeGreaterThanOrEqual(1000)
    await closeTooltip(userEvent)
  },
})

export const OpensOnKeyboardFocusWithoutDelay = meta.story({
  args: { delay: 3000 },
  play: async ({ args, canvas, userEvent }) => {
    const button = canvas.getByRole('button', { name: trigger })
    await userEvent.tab()
    await expect(button).toHaveFocus()
    await findPopup(text, 1500)
    await expect(button).toHaveFocus()
    await expect(args.onOpenChange).toHaveBeenCalledWith(
      true,
      reason('trigger-focus'),
    )
    await closeTooltip(userEvent)
  },
})

export const SitsCenteredAboveTheTrigger = meta.story({
  play: async ({ canvas, userEvent }) => {
    const button = canvas.getByRole('button', { name: trigger })
    await pointAt(userEvent, button)
    const box = (await findPopup()).getBoundingClientRect()
    const anchor = button.getBoundingClientRect()
    await expect(Math.round(anchor.top - box.bottom)).toBe(4)
    await expect(centerOffset(anchor, box)).toBeLessThan(1)
    await closeTooltip(userEvent)
  },
})

export const SitsCenteredBelowTheTriggerOnTheBottomSide = meta.story({
  args: { side: 'bottom' },
  play: async ({ canvas, userEvent }) => {
    const button = canvas.getByRole('button', { name: trigger })
    await pointAt(userEvent, button)
    const box = (await findPopup()).getBoundingClientRect()
    const anchor = button.getBoundingClientRect()
    await expect(Math.round(box.top - anchor.bottom)).toBe(4)
    await expect(centerOffset(anchor, box)).toBeLessThan(1)
    await closeTooltip(userEvent)
  },
})

export const LinesUpWithItsAnchor = meta.story({
  render: (args) => <AnchoredTooltip {...args} />,
  play: async ({ canvas, userEvent }) => {
    const button = canvas.getByRole('button', { name: trigger })
    await pointAt(userEvent, button)
    const box = (await findPopup()).getBoundingClientRect()
    const anchor = canvas.getByText('Anchor').getBoundingClientRect()
    await expect(box.bottom).toBeLessThan(anchor.top)
    await expect(box.left).toBeCloseTo(anchor.left, 0)
    await closeTooltip(userEvent)
  },
})

export const AddsNoDescriptionToTheTrigger = meta.story({
  args: { iconOnly: true },
  play: async ({ canvas, userEvent }) => {
    const button = canvas.getByRole('button', { name: trigger })
    await pointAt(userEvent, button)
    const popup = await findPopup()
    await expect(button).not.toHaveAttribute('aria-describedby')
    await expect(popup).not.toHaveAttribute('role')
    await closeTooltip(userEvent)
  },
})

export const ClosesWhenPointerLeaves = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    const button = canvas.getByRole('button', { name: trigger })
    await pointAt(userEvent, button)
    await findPopup()
    await userEvent.unhover(button)
    await pointAway(userEvent)
    await closed()
    await expect(button).not.toHaveAttribute('data-popup-open')
    await expect(args.onOpenChange).toHaveBeenLastCalledWith(
      false,
      reason('trigger-hover'),
    )
  },
})

export const StaysOpenWhileThePointerIsOverIt = meta.story({
  play: async ({ canvas, userEvent }) => {
    const button = canvas.getByRole('button', { name: trigger })
    await pointAt(userEvent, button)
    const popup = await findPopup()
    await userEvent.unhover(button)
    await pointAt(userEvent, popup)
    await expect(closed(1000)).rejects.toThrow()
    await closeTooltip(userEvent)
  },
})

export const ClosesWhenFocusLeaves = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    const button = canvas.getByRole('button', { name: trigger })
    await userEvent.tab()
    await expect(button).toHaveFocus()
    await findPopup()
    await userEvent.tab()
    await expect(button).not.toHaveFocus()
    await closed()
    await expect(args.onOpenChange).toHaveBeenLastCalledWith(
      false,
      reason('trigger-focus'),
    )
  },
})

export const ClosesOnEscape = meta.story({
  args: { defaultOpen: true },
  play: async ({ args, userEvent }) => {
    await findPopup()
    await userEvent.keyboard('{Escape}')
    await closed()
    await expect(args.onOpenChange).toHaveBeenLastCalledWith(
      false,
      reason('escape-key'),
    )
  },
})

export const ClosesOnOutsidePress = meta.story({
  args: { defaultOpen: true },
  play: async ({ args, userEvent }) => {
    await findPopup()
    await userEvent.pointer({
      coords: { clientX: innerWidth - 8, clientY: innerHeight - 8 },
      keys: '[MouseLeft]',
      target: document.body,
    })
    await closed()
    await expect(args.onOpenChange).toHaveBeenLastCalledWith(
      false,
      reason('outside-press'),
    )
  },
})

export const ClosesOnTriggerPressAndStaysClosed = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    const button = canvas.getByRole('button', { name: trigger })
    await pointAt(userEvent, button)
    await findPopup()
    await userEvent.click(button)
    await closed()
    await expect(args.onOpenChange).toHaveBeenLastCalledWith(
      false,
      reason('trigger-press'),
    )
    await expect(
      screen.findByText(text, {}, { timeout: 500 }),
    ).rejects.toThrow()
  },
})

export const LetsThePressReachTheTrigger = meta.story({
  args: { onClick: fn() },
  play: async ({ args, canvas, userEvent }) => {
    const button = canvas.getByRole('button', { name: trigger })
    await pointAt(userEvent, button)
    await findPopup()
    await expect(args.onClick).not.toHaveBeenCalled()
    await userEvent.click(button)
    await closed()
    await expect(args.onClick).toHaveBeenCalledOnce()
  },
})

export const DisabledNeverOpens = meta.story({
  args: { disabled: true },
  play: async ({ args, canvas, userEvent }) => {
    const button = canvas.getByRole('button', { name: trigger })
    await expect(button).toBeEnabled()
    await pointAt(userEvent, button)
    await expect(
      screen.findByText(text, {}, { timeout: 1000 }),
    ).rejects.toThrow()
    await userEvent.unhover(button)
    await pointAway(userEvent)
    await userEvent.tab()
    await expect(button).toHaveFocus()
    await expect(args.onOpenChange).not.toHaveBeenCalled()
    await expect(
      screen.findByText(text, {}, { timeout: 500 }),
    ).rejects.toThrow()
  },
})

export const OpensTheNextOneAtOnceInAGroup = meta.story({
  args: { delay: 3000 },
  render: (args) => <GroupedTooltips {...args} />,
  play: async ({ canvas, userEvent }) => {
    const first = canvas.getByRole('button', { name: 'Align left' })
    const second = canvas.getByRole('button', { name: 'Align center' })
    await pointAt(userEvent, first)
    await findPopup('Align left', 8000)
    await userEvent.unhover(first)
    await pointAt(userEvent, second)
    await findPopup('Align center', 1500)
    await closed(5000, 'Align left')
    await expect(second).toHaveAttribute('data-popup-open')
    await closeTooltip(userEvent, 'Align center')
  },
})

export const ShowsTheHintOfTheHoveredTrigger = meta.story({
  render: (args) => <SharedTooltip {...args} />,
  play: async ({ canvas, userEvent }) => {
    const first = canvas.getByRole('button', { name: 'Save' })
    const second = canvas.getByRole('button', { name: 'Share' })
    await pointAt(userEvent, second)
    await findPopup('Sends a link to the team')
    await expect(second).toHaveAttribute('data-popup-open')
    await expect(first).not.toHaveAttribute('data-popup-open')
    await expect(screen.queryByText('Keeps the draft')).toBeNull()
    await closeTooltip(userEvent, 'Sends a link to the team')
  },
})
