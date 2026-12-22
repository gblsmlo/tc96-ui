import { PreviewCard } from '@tc96/primitives/preview-card'
import { expect, fn, screen, waitFor } from 'storybook/test'
import preview from '../../../.storybook/preview'
import {
  ComposedPreviewCard,
  PreviewCardRoom,
  type PreviewCardStoryArgs,
  previewCardArgs,
  AnchoredPreviewCard,
  SharedPreviewCard,
} from './preview-card-fixtures.tsx'

const { title, trigger } = previewCardArgs

const meta = preview.type<{ args: PreviewCardStoryArgs }>().meta({
  title: 'Primitives/PreviewCard/Behaviors',
  component: PreviewCard,
  tags: ['!autodocs'],
  decorators: [PreviewCardRoom],
  args: { ...previewCardArgs, delay: 50, onOpenChange: fn() },
  render: (args) => <ComposedPreviewCard {...args} />,
})

const reason = (value: string) => expect.objectContaining({ reason: value })

const pointAt = async (
  user: { pointer: (input: object) => Promise<unknown> },
  element: Element,
) => {
  const { height, left, top, width } = element.getBoundingClientRect()
  await user.pointer({
    coords: { clientX: left + width / 2, clientY: top + height / 2 },
    target: element,
  })
}

const findPopup = async () => {
  const heading = await screen.findByText(title, {}, { timeout: 5000 })
  const popup = heading.closest(
    '[data-slot="preview-card-content"]',
  ) as HTMLElement
  await waitFor(() => expect(popup).toBeVisible(), { timeout: 5000 })
  await Promise.all(
    popup
      .getAnimations({ subtree: true })
      .map((animation) => animation.finished),
  )
  return popup
}

const closed = (timeout = 5000, text = title) =>
  waitFor(() => expect(screen.queryByText(text)).toBeNull(), { timeout })

const closePreview = async (
  user: { keyboard: (text: string) => Promise<unknown> },
  text = title,
) => {
  await user.keyboard('{Escape}')
  await closed(5000, text)
}

export const OpensOnHover = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    const link = canvas.getByRole('link', { name: trigger })
    await expect(screen.queryByText(title)).toBeNull()
    await pointAt(userEvent, link)
    const popup = await findPopup()
    await expect(args.onOpenChange).toHaveBeenCalledWith(
      true,
      reason('trigger-hover'),
    )
    await expect(link).toHaveAttribute('data-popup-open')
    await expect(popup).toBeVisible()
    await closePreview(userEvent)
  },
})

export const OpensOnKeyboardFocus = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    const link = canvas.getByRole('link', { name: trigger })
    await userEvent.tab()
    await expect(link).toHaveFocus()
    await findPopup()
    await expect(link).toHaveFocus()
    await expect(args.onOpenChange).toHaveBeenCalledWith(
      true,
      reason('trigger-focus'),
    )
    await closePreview(userEvent)
  },
})

export const WaitsForItsDelayBeforeOpening = meta.story({
  args: { delay: 1000 },
  play: async ({ canvas, userEvent }) => {
    const link = canvas.getByRole('link', { name: trigger })
    const start = performance.now()
    await pointAt(userEvent, link)
    await findPopup()
    await expect(performance.now() - start).toBeGreaterThanOrEqual(1000)
    await closePreview(userEvent)
  },
})

export const AddsNoPopupAttributesToTheLink = meta.story({
  play: async ({ canvas, userEvent }) => {
    const link = canvas.getByRole('link', { name: trigger })
    await pointAt(userEvent, link)
    const popup = await findPopup()
    await expect(link).not.toHaveAttribute('aria-haspopup')
    await expect(link).not.toHaveAttribute('aria-expanded')
    await expect(link).not.toHaveAttribute('aria-describedby')
    await expect(popup).not.toHaveAttribute('role')
    await closePreview(userEvent)
  },
})

export const SitsCenteredUnderTheLink = meta.story({
  play: async ({ canvas, userEvent }) => {
    const link = canvas.getByRole('link', { name: trigger })
    await pointAt(userEvent, link)
    const box = (await findPopup()).getBoundingClientRect()
    const anchor = link.getBoundingClientRect()
    await expect(Math.round(box.top - anchor.bottom)).toBe(4)
    await expect(
      Math.abs(box.left + box.width / 2 - (anchor.left + anchor.width / 2)),
    ).toBeLessThan(1)
    await closePreview(userEvent)
  },
})

export const LinesUpWithItsAnchor = meta.story({
  render: (args) => <AnchoredPreviewCard {...args} />,
  play: async ({ canvas, userEvent }) => {
    const link = canvas.getByRole('link', { name: trigger })
    await pointAt(userEvent, link)
    const box = (await findPopup()).getBoundingClientRect()
    const anchor = canvas.getByText('Anchor').getBoundingClientRect()
    await expect(box.top).toBeGreaterThan(anchor.bottom)
    await expect(box.left).toBeCloseTo(anchor.left, 0)
    await closePreview(userEvent)
  },
})

export const ClosesWhenPointerLeaves = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    const link = canvas.getByRole('link', { name: trigger })
    await pointAt(userEvent, link)
    await findPopup()
    await userEvent.unhover(link)
    await userEvent.pointer({
      coords: { clientX: innerWidth - 8, clientY: innerHeight - 8 },
      target: document.body,
    })
    await closed()
    await expect(link).not.toHaveAttribute('data-popup-open')
    await expect(args.onOpenChange).toHaveBeenLastCalledWith(
      false,
      reason('trigger-hover'),
    )
  },
})

export const StaysOpenWhileThePointerIsOverIt = meta.story({
  args: { closeDelay: 500 },
  play: async ({ canvas, userEvent }) => {
    const link = canvas.getByRole('link', { name: trigger })
    await pointAt(userEvent, link)
    const popup = await findPopup()
    await userEvent.unhover(link)
    await pointAt(userEvent, popup)
    await expect(closed(1500)).rejects.toThrow()
    await closePreview(userEvent)
  },
})

export const ClosesWhenFocusLeaves = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    const link = canvas.getByRole('link', { name: trigger })
    await userEvent.tab()
    await expect(link).toHaveFocus()
    await findPopup()
    await userEvent.tab()
    await expect(link).not.toHaveFocus()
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
  play: async ({ args, canvasElement, userEvent }) => {
    await findPopup()
    await userEvent.click(canvasElement)
    await closed()
    await expect(args.onOpenChange).toHaveBeenLastCalledWith(
      false,
      reason('outside-press'),
    )
  },
})

export const ShowsThePreviewOfTheHoveredLink = meta.story({
  render: (args) => <SharedPreviewCard {...args} />,
  play: async ({ canvas, userEvent }) => {
    const first = canvas.getByRole('link', { name: 'First link' })
    const second = canvas.getByRole('link', { name: 'Second link' })
    await pointAt(userEvent, second)
    const text = await screen.findByText(
      'Second preview',
      {},
      { timeout: 5000 },
    )
    await waitFor(() => expect(text).toBeVisible())
    await expect(second).toHaveAttribute('data-popup-open')
    await expect(first).not.toHaveAttribute('data-popup-open')
    await expect(screen.queryByText('First preview')).toBeNull()
    await closePreview(userEvent, 'Second preview')
  },
})

export const OpensOnTheSideItIsGiven = meta.story({
  args: { side: 'top' },
  decorators: [
    (Story) => (
      <div className="pt-24">
        <Story />
      </div>
    ),
  ],
  play: async ({ canvas, userEvent }) => {
    const link = canvas.getByRole('link', { name: trigger })
    await userEvent.tab()
    const popup = await findPopup()
    await expect(popup.getBoundingClientRect().bottom).toBeLessThanOrEqual(
      link.getBoundingClientRect().top,
    )
    await closePreview(userEvent)
  },
})
