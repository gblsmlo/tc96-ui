import {
  AnchoredToastProvider,
  anchoredToastManager,
  ToastProvider,
  toastManager,
} from '@tc96/primitives/toast'
import { expect, fn, isInaccessible, screen, waitFor } from 'storybook/test'
import preview from '../../../.storybook/preview'
import {
  AnchoredToast,
  AnchorlessToast,
  ArchiveWithUndo,
  ComposedToast,
  SaveDraft,
  SaveSettings,
  StackedToasts,
  toastArgs,
  UploadFiles,
} from './toast-fixtures.tsx'

const { description, title } = toastArgs

const closeAllToasts = async () => {
  toastManager.close()
  anchoredToastManager.close()
  await waitFor(() => expect(screen.queryAllByRole('dialog')).toHaveLength(0), {
    timeout: 3000,
  })
}

const meta = preview.meta({
  title: 'Primitives/Toast/Behaviors',
  component: ToastProvider,
  tags: ['!autodocs'],
  render: ({ position }) => (
    <ComposedToast {...toastArgs} position={position} showOnMount={false} />
  ),
})

export const ShowsAToastWhenAdded = meta.story({
  play: async ({ canvas, userEvent }) => {
    await expect(screen.queryByRole('dialog')).toBeNull()
    await userEvent.click(canvas.getByRole('button', { name: 'Show toast' }))
    const toast = await screen.findByRole('dialog', { name: title })
    await expect(toast).toHaveAccessibleDescription(description)
    await closeAllToasts()
  },
})

export const AnnouncesToastsPolitely = meta.story({
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Show toast' }))
    const toast = await screen.findByRole('dialog', { name: title })
    const region = screen.getByRole('region', { name: 'Notifications' })
    await expect(region).toContainElement(toast)
    await expect(region).toHaveAttribute('aria-live', 'polite')
    await closeAllToasts()
  },
})

export const LeavesFocusOnTheTrigger = meta.story({
  play: async ({ canvas, userEvent }) => {
    const trigger = canvas.getByRole('button', { name: 'Show toast' })
    await userEvent.click(trigger)
    await screen.findByRole('dialog', { name: title })
    await expect(trigger).toHaveFocus()
    await closeAllToasts()
  },
})

export const HidesTheTypeIconFromScreenReaders = meta.story({
  render: () => (
    <ComposedToast {...toastArgs} showOnMount={false} type="success" />
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Show toast' }))
    const toast = await screen.findByRole('dialog', { name: title })
    const icon = toast.querySelector('svg') as SVGElement
    await waitFor(() => expect(icon).toBeVisible())
    await expect(isInaccessible(icon)).toBe(true)
    await closeAllToasts()
  },
})

export const ClosesTheToastFromItsAction = meta
  .type<{ args: { onUndo?: () => void } }>()
  .story({
    args: { onUndo: fn() },
    render: ({ onUndo }) => (
      <ArchiveWithUndo onUndo={onUndo} showOnMount={false} />
    ),
    play: async ({ args, canvas, userEvent }) => {
      await userEvent.click(canvas.getByRole('button', { name: 'Archive' }))
      await userEvent.click(await screen.findByRole('button', { name: 'Undo' }))
      await expect(args.onUndo).toHaveBeenCalledOnce()
      await waitFor(() =>
        expect(screen.queryByText('Message archived')).not.toBeInTheDocument(),
      )
      await expect(screen.getAllByRole('dialog')).toHaveLength(1)
      await closeAllToasts()
    },
  })

export const KeepsOneToastPerId = meta.story({
  render: () => <SaveSettings showOnMount={false} />,
  play: async ({ canvas, userEvent }) => {
    const save = canvas.getByRole('button', { name: 'Save' })
    await userEvent.click(save)
    await screen.findByRole('dialog', { name: 'Settings saved' })
    await userEvent.click(save)
    await expect(screen.getAllByText('Settings saved')).toHaveLength(1)
    await closeAllToasts()
  },
})

export const ReplaysAnAnimationWhenAddedAgain = meta.story({
  render: () => <SaveSettings showOnMount={false} />,
  play: async ({ canvas, userEvent }) => {
    const save = canvas.getByRole('button', { name: 'Save' })
    await userEvent.click(save)
    const toast = await screen.findByRole('dialog', { name: 'Settings saved' })
    const animations = () =>
      toast.getAnimations().filter((item) => item instanceof CSSAnimation)
    await expect(animations()).toHaveLength(0)
    await userEvent.click(save)
    await waitFor(() => expect(animations()).toHaveLength(1))
    await expect(animations()).toHaveLength(1)
    await closeAllToasts()
  },
})

export const ClosesAfterItsTimeout = meta.story({
  render: () => (
    <ComposedToast {...toastArgs} showOnMount={false} timeout={1000} />
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Show toast' }))
    const toast = await screen.findByRole('dialog', { name: title })
    await waitFor(
      () => expect(screen.queryByRole('dialog', { name: title })).toBeNull(),
      { timeout: 5000 },
    )
    await expect(toast).not.toBeInTheDocument()
  },
})

export const ClosesOnEscape = meta.story({
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Show toast' }))
    const toast = await screen.findByRole('dialog', { name: title })
    await userEvent.keyboard('{F6}')
    await userEvent.tab()
    await expect(toast).toHaveFocus()
    await userEvent.keyboard('{Escape}')
    await waitFor(() =>
      expect(screen.queryByRole('dialog', { name: title })).toBeNull(),
    )
    await expect(toast).not.toBeInTheDocument()
    await closeAllToasts()
  },
})

export const ExpandsTheStackOnFocus = meta.story({
  render: () => <StackedToasts />,
  play: async ({ userEvent }) => {
    await screen.findByRole('dialog', { name: 'Toast 3' })
    const overlaps = () => {
      const boxes = screen
        .getAllByRole('dialog')
        .map((toast) => toast.getBoundingClientRect())
        .sort((a, b) => a.top - b.top)
      return boxes
        .slice(1)
        .filter((box, index) => box.top < (boxes[index]?.bottom ?? 0)).length
    }
    await expect(overlaps()).toBeGreaterThan(0)
    await userEvent.keyboard('{F6}')
    await waitFor(() => expect(overlaps()).toBe(0))
    await expect(overlaps()).toBe(0)
    await closeAllToasts()
  },
})

export const UpdatesOneToastWhenThePromiseResolves = meta.story({
  render: () => <UploadFiles delay={1500} showOnMount={false} />,
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Upload files' }))
    const toast = await screen.findByRole('dialog', { name: 'Uploading…' })
    await waitFor(() => expect(toast).toHaveAccessibleName('Upload complete'), {
      timeout: 5000,
    })
    await expect(toast).toHaveAccessibleDescription('3 files uploaded')
    await expect(screen.getAllByRole('dialog')).toHaveLength(1)
    await closeAllToasts()
  },
})

export const SitsBesideItsAnchor = meta.story({
  decorators: [
    (Story) => (
      <div className="p-24">
        <Story />
      </div>
    ),
  ],
  render: () => <SaveDraft showOnMount={false} />,
  play: async ({ canvas, userEvent }) => {
    const save = canvas.getByRole('button', { name: 'Save draft' })
    await userEvent.click(save)
    const region = screen.getByRole('region', {
      name: 'Anchored notifications',
    })
    const toast = await screen.findByRole('dialog', { name: 'Draft saved' })
    await expect(region).toContainElement(toast)
    await waitFor(() => {
      const anchor = save.getBoundingClientRect()
      const box = toast.getBoundingClientRect()
      const gap = Math.min(
        Math.abs(anchor.top - box.bottom),
        Math.abs(box.top - anchor.bottom),
      )
      expect(gap).toBeLessThan(10)
    })
    await closeAllToasts()
  },
})

export const LeavesEscapeToTheAnchorTooltip = meta.story({
  render: () => <SaveDraft showOnMount={false} />,
  play: async ({ canvas, userEvent }) => {
    const save = canvas.getByRole('button', { name: 'Save draft' })
    await userEvent.click(save)
    await screen.findByRole('dialog', { name: 'Draft saved' })
    await userEvent.unhover(save)
    await userEvent.hover(save)
    const tooltip = await screen.findByText('Save draft')
    await waitFor(() => expect(tooltip).toBeVisible())
    await userEvent.keyboard('{Escape}')
    await waitFor(() => expect(screen.queryByText('Save draft')).toBeNull(), {
      timeout: 3000,
    })
    await expect(tooltip).not.toBeInTheDocument()
    await closeAllToasts()
  },
})

export const ShowsNothingWithoutAnAnchor = meta.story({
  render: () => <AnchorlessToast />,
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Show toast' }))
    await screen.findByRole('dialog', { name: 'Draft saved' })
    await expect(screen.queryByText('Link copied')).toBeNull()
    await closeAllToasts()
  },
})

export const ShowsOnlyTheTitleInTheCompactStyle = meta.story({
  render: () => (
    <AnchoredToast showOnMount={false} tooltipStyle type="success" />
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Show toast' }))
    const toast = await screen.findByRole('dialog', { name: 'Heads up!' })
    await expect(toast.querySelector('svg')).toBeNull()
    await expect(screen.queryByText(description)).toBeNull()
    await closeAllToasts()
  },
})

export const PlacesTheStackByPosition = meta.story({
  args: { position: 'top-center' },
  render: ({ position }) => (
    <ComposedToast {...toastArgs} position={position} />
  ),
  play: async () => {
    const toast = await screen.findByRole('dialog', { name: title })
    await waitFor(() => {
      const box = toast.getBoundingClientRect()
      expect(box.top).toBeGreaterThanOrEqual(0)
      expect(box.bottom).toBeLessThan(window.innerHeight / 2)
      expect(box.left + box.width / 2).toBeCloseTo(
        document.documentElement.clientWidth / 2,
        0,
      )
    })
    await closeAllToasts()
  },
})

export const TakesTheRegionNamesItIsGiven = meta.story({
  render: () => (
    <ToastProvider viewportProps={{ 'aria-label': 'Notificações' }}>
      <AnchoredToastProvider
        viewportProps={{ 'aria-label': 'Notificações ancoradas' }}
      >
        {null}
      </AnchoredToastProvider>
    </ToastProvider>
  ),
  play: async () => {
    await expect(
      screen.getAllByRole('region').map((region) => region.ariaLabel),
    ).toEqual(
      expect.arrayContaining(['Notificações', 'Notificações ancoradas']),
    )
    await expect(
      screen.queryByRole('region', { name: /notifications/i }),
    ).toBeNull()
  },
})
