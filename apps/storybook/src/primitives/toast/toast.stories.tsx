import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  AnchoredToastProvider,
  anchoredToastManager,
  ToastProvider,
  toastManager,
} from '@tc96/primitives/toast'
import {
  expect,
  fn,
  isInaccessible,
  screen,
  userEvent,
  waitFor,
  within,
} from 'storybook/test'
import {
  AnchoredToast,
  ArchiveWithUndo,
  ComposedToast,
  SaveDraft,
  SaveSettings,
  StackedToasts,
  toastControlArgs,
  UploadFiles,
} from './toast-layouts.tsx'

const { description, title } = toastControlArgs

const onAction = fn()

const showToast = async (canvasElement: HTMLElement, name = 'Show toast') => {
  const trigger = within(canvasElement).getByRole('button', { name })
  await userEvent.click(trigger)
  return trigger
}

const closeAllToasts = async () => {
  toastManager.close()
  anchoredToastManager.close()
  await waitFor(() => expect(screen.queryAllByRole('dialog')).toHaveLength(0), {
    timeout: 3000,
  })
}

const meta = {
  args: { position: 'bottom-right' },
  beforeEach: () => {
    onAction.mockClear()
  },
  component: ToastProvider,
  render: ({ position }) => (
    <ComposedToast
      {...toastControlArgs}
      position={position ?? toastControlArgs.position}
      showOnMount={false}
    />
  ),
  subcomponents: { AnchoredToastProvider },
  title: 'Primitives/Toast',
} satisfies Meta<typeof ToastProvider>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Success: Story = {
  render: ({ position }) => (
    <ComposedToast
      {...toastControlArgs}
      position={position ?? toastControlArgs.position}
      showOnMount={false}
      type="success"
    />
  ),
}

export const ErrorType: Story = {
  name: 'Error',
  render: ({ position }) => (
    <ComposedToast
      {...toastControlArgs}
      position={position ?? toastControlArgs.position}
      showOnMount={false}
      type="error"
    />
  ),
}

export const Info: Story = {
  render: ({ position }) => (
    <ComposedToast
      {...toastControlArgs}
      position={position ?? toastControlArgs.position}
      showOnMount={false}
      type="info"
    />
  ),
}

export const Warning: Story = {
  render: ({ position }) => (
    <ComposedToast
      {...toastControlArgs}
      position={position ?? toastControlArgs.position}
      showOnMount={false}
      type="warning"
    />
  ),
}

export const Loading: Story = {
  render: ({ position }) => (
    <ComposedToast
      {...toastControlArgs}
      position={position ?? toastControlArgs.position}
      showOnMount={false}
      type="loading"
    />
  ),
}

export const TopLeft: Story = {
  args: { position: 'top-left' },
}

export const TopCenter: Story = {
  args: { position: 'top-center' },
}

export const TopRight: Story = {
  args: { position: 'top-right' },
}

export const BottomLeft: Story = {
  args: { position: 'bottom-left' },
}

export const BottomCenter: Story = {
  args: { position: 'bottom-center' },
}

export const TitleOnly: Story = {
  render: ({ position }) => (
    <ComposedToast
      {...toastControlArgs}
      position={position ?? toastControlArgs.position}
      showOnMount={false}
      description=""
    />
  ),
}

export const WithAction: Story = {
  render: ({ position }) => (
    <ComposedToast
      {...toastControlArgs}
      position={position ?? toastControlArgs.position}
      showOnMount={false}
      action
    />
  ),
}

export const Stacked: Story = {
  render: () => <StackedToasts showOnMount={false} />,
}

export const Anchored: Story = {
  render: () => <AnchoredToast showOnMount={false} />,
}

export const TooltipStyle: Story = {
  render: () => <AnchoredToast showOnMount={false} tooltipStyle />,
}

export const ShowsOnAdd: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <ComposedToast {...toastControlArgs} showOnMount={false} />,
  play: async ({ canvasElement }) => {
    await expect(screen.queryByRole('dialog')).toBeNull()
    await showToast(canvasElement)
    const toast = await screen.findByRole('dialog', { name: title })
    await expect(toast).toHaveAccessibleDescription(description)
    await closeAllToasts()
  },
}

export const AnnouncedQuietly: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <ComposedToast {...toastControlArgs} showOnMount={false} />,
  play: async ({ canvasElement }) => {
    const trigger = await showToast(canvasElement)
    const region = screen.getByRole('region', { name: 'Notifications' })
    await expect(region).toHaveAttribute('aria-live', 'polite')
    await expect(
      await within(region).findByRole('dialog', { name: title }),
    ).toBeInTheDocument()
    await expect(trigger).toHaveFocus()
    await closeAllToasts()
  },
}

export const TypeIconHidden: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => (
    <ComposedToast
      {...toastControlArgs}
      showOnMount={false}
      title="Changes saved"
      type="success"
    />
  ),
  play: async ({ canvasElement }) => {
    await showToast(canvasElement)
    const toast = await screen.findByRole('dialog', { name: 'Changes saved' })
    const icon = toast.querySelector('[data-slot="toast-icon"] svg')
    await expect(icon).not.toBeNull()
    await expect(isInaccessible(icon as Element)).toBe(true)
    await closeAllToasts()
  },
}

export const ActionCloses: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <ArchiveWithUndo onUndo={onAction} showOnMount={false} />,
  play: async ({ canvasElement }) => {
    await showToast(canvasElement, 'Archive')
    await userEvent.click(await screen.findByRole('button', { name: 'Undo' }))
    await expect(onAction).toHaveBeenCalledOnce()
    await expect(
      await screen.findByText('Message restored'),
    ).toBeInTheDocument()
    await waitFor(() =>
      expect(screen.queryByText('Message archived')).not.toBeInTheDocument(),
    )
    await closeAllToasts()
  },
}

export const SameIdUpdates: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <SaveSettings showOnMount={false} />,
  play: async ({ canvasElement }) => {
    const save = await showToast(canvasElement, 'Save')
    const toast = await screen.findByRole('dialog', { name: 'Settings saved' })
    await expect(toast.className).not.toMatch(/animate-toast-success/)
    await userEvent.click(save)
    await waitFor(() =>
      expect(toast.className).toMatch(/animate-toast-success-odd/),
    )
    await expect(screen.getAllByText('Settings saved')).toHaveLength(1)
    await closeAllToasts()
  },
}

export const ClosesAfterTimeout: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => (
    <ComposedToast {...toastControlArgs} showOnMount={false} timeout={1000} />
  ),
  play: async ({ canvasElement }) => {
    await showToast(canvasElement)
    await expect(
      await screen.findByRole('dialog', { name: title }),
    ).toBeInTheDocument()
    await waitFor(
      () => expect(screen.queryByRole('dialog', { name: title })).toBeNull(),
      { timeout: 5000 },
    )
  },
}

export const PromiseSettles: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <UploadFiles delay={1500} showOnMount={false} />,
  play: async ({ canvasElement }) => {
    await showToast(canvasElement, 'Upload files')
    const toast = await screen.findByRole('dialog', { name: 'Uploading…' })
    await expect(toast).toHaveAttribute('data-type', 'loading')
    await waitFor(() => expect(toast).toHaveAccessibleName('Upload complete'), {
      timeout: 5000,
    })
    await expect(toast).toHaveAttribute('data-type', 'success')
    await expect(toast).toHaveAccessibleDescription('3 files uploaded')
    await expect(screen.getAllByRole('dialog')).toHaveLength(1)
    await closeAllToasts()
  },
}

export const AnchoredToElement: Story = {
  tags: ['!dev', '!autodocs'],
  decorators: [
    (Story) => (
      <div className="p-24">
        <Story />
      </div>
    ),
  ],
  render: () => <SaveDraft showOnMount={false} />,
  play: async ({ canvasElement }) => {
    const save = await showToast(canvasElement, 'Save draft')
    const region = screen.getByRole('region', {
      name: 'Anchored notifications',
    })
    const text = await within(region).findByText('Draft saved')
    await waitFor(() => expect(text).toBeVisible())
    const popup = text.closest('[role="dialog"]') as HTMLElement
    await waitFor(() => {
      const anchor = save.getBoundingClientRect()
      const box = popup.getBoundingClientRect()
      const gap = Math.min(
        Math.abs(anchor.top - box.bottom),
        Math.abs(box.top - anchor.bottom),
      )
      expect(gap).toBeLessThan(10)
    })
    await userEvent.unhover(save)
    await userEvent.keyboard('{Escape}')
    await waitFor(() => expect(screen.queryByText('Save draft')).toBeNull(), {
      timeout: 3000,
    })
    await closeAllToasts()
  },
}

export const TooltipTitleOnly: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <AnchoredToast showOnMount={false} tooltipStyle />,
  play: async ({ canvasElement }) => {
    await showToast(canvasElement)
    const toast = await screen.findByRole('dialog', { name: 'Heads up!' })
    await expect(
      within(toast).queryByText('Describe what happened here.'),
    ).toBeNull()
    await expect(toast.querySelector('[data-slot="toast-icon"]')).toBeNull()
    await closeAllToasts()
  },
}

export const PlacedByPosition: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <ComposedToast {...toastControlArgs} position="top-center" />,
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
}
