import type { Meta, StoryObj } from '@storybook/react-vite'
import { Button } from '@tc96/primitives/button'
import {
  StateGuard,
  StateSurface,
  type StateSurfaceKind,
} from '@tc96/patterns'
import { expect, fn, mocked, userEvent, within } from 'storybook/test'
import { metaComponent } from '../../../test-utils/meta-component'
import { StateCanvas } from './state-canvas.tsx'
import { ContactsRegion } from './state-contacts.tsx'
import {
  type StateControls,
  stateControlArgs,
  stateControlArgTypes,
} from './state-controls.ts'
import { ComposedState, TwoActionsState } from './state-layouts.tsx'

type StateStoryArgs = StateControls & {
  className?: string
  onAction: () => void
}

const copy = { description: 'Nothing to show here.', title: 'Nothing here' }
const child = <p>Confidential record</p>
const kindRoles: readonly (readonly [StateSurfaceKind, 'alert' | 'status'])[] =
  [
    ['empty', 'status'],
    ['no-result', 'status'],
    ['not-found', 'status'],
    ['error', 'alert'],
    ['permission', 'alert'],
  ]
const destructiveKinds: readonly StateSurfaceKind[] = ['error', 'permission']

const meta = {
  args: { ...stateControlArgs, onAction: fn() },
  argTypes: { ...stateControlArgTypes, onAction: { control: false } },
  component: metaComponent(StateGuard),
  decorators: [StateCanvas],
  parameters: { controls: { exclude: ['icon', 'onAction', 'state'] } },
  render: ({ onAction: _onAction, ...args }) => <ComposedState {...args} />,
  subcomponents: { StateSurface },
  title: 'Patterns/Surfaces/State',
} satisfies Meta<StateStoryArgs>

export default meta

type Story = StoryObj<StateStoryArgs>

export const Default: Story = {}

export const NoResult: Story = { args: { state: 'no-result' } }

export const ErrorState: Story = { args: { state: 'error' } }

export const Permission: Story = { args: { state: 'permission' } }

export const NotFound: Story = { args: { state: 'not-found' } }

export const Loading: Story = { args: { state: 'loading' } }

export const Data: Story = { args: { state: 'data' } }

export const CustomIcon: Story = { args: { icon: 'custom' } }

export const NoIcon: Story = { args: { icon: 'none' } }

export const WithActions: Story = { args: { actions: true, state: 'error' } }

export const TwoActions: Story = {
  render: () => <TwoActionsState state="error" />,
}

export const FramedSurface: Story = {
  args: {
    actionLabel: 'Clear filters',
    actions: true,
    className: 'rounded-xl border border-dashed',
    state: 'no-result',
  },
}

export const LoadingWithoutDescription: Story = {
  args: { description: '', state: 'loading', title: 'Loading records' },
}

export const SwitchingStates: Story = {
  render: () => <ContactsRegion />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)

    await expect(canvas.getByRole('region', { name: 'Contacts' })).toBeVisible()
    await expect(canvas.getByText('Marina Costa')).toBeVisible()
    await expect(
      canvas.getByRole('button', { name: 'Loaded' }),
    ).toHaveAttribute('aria-pressed', 'true')
  },
}

export const RoleFollowsKindWithoutAriaLive: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => (
    <div className="flex flex-col gap-6">
      {kindRoles.map(([kind]) => (
        <div data-testid={kind} key={kind}>
          <StateSurface {...copy} kind={kind} />
        </div>
      ))}
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)

    for (const [kind, role] of kindRoles) {
      const wrapper = canvas.getByTestId(kind)
      const root = wrapper.querySelector('[data-slot="empty"]')

      await expect(within(wrapper).getByRole(role)).toBe(root)
      await expect(
        within(wrapper).queryByRole(role === 'alert' ? 'status' : 'alert'),
      ).toBeNull()
      await expect(root).toHaveAttribute('data-kind', kind)
      await expect(root?.hasAttribute('aria-live')).toBe(false)
    }
  },
}

export const DefaultIconInMutedFrame: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <ComposedState {...stateControlArgs} state="empty" />,
  play: async ({ canvasElement }) => {
    const frame = canvasElement.querySelector('[data-slot="icon-frame"]')

    await expect(frame).toHaveAttribute('aria-hidden', 'true')
    await expect(frame).toHaveAttribute('data-shape', 'rounded')
    await expect(frame).toHaveAttribute('data-variant', 'color')
    await expect(frame).toHaveAttribute('data-size', 'xl')
    await expect(frame?.querySelector('svg')).not.toBeNull()
    await expect(frame?.className).toContain('bg-muted/60')
    await expect(frame?.className).not.toContain('bg-muted ')
    await expect(frame?.getAttribute('style') ?? '').not.toContain('color')
    await expect(frame?.className).not.toMatch(/text-(?!foreground)/)
  },
}

export const DestructiveKindsTintTheFrame: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => (
    <div className="flex flex-col gap-6">
      {destructiveKinds.map((kind) => (
        <div data-testid={kind} key={kind}>
          <StateSurface {...copy} kind={kind} />
        </div>
      ))}
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)

    for (const kind of destructiveKinds) {
      const frame = canvas
        .getByTestId(kind)
        .querySelector('[data-slot="icon-frame"]')
      const style = frame?.getAttribute('style') ?? ''

      await expect(frame).toHaveAttribute('data-shape', 'rounded')
      await expect(frame).toHaveAttribute('data-variant', 'color')
      await expect(frame).toHaveAttribute('data-size', 'xl')
      await expect(style).toContain('var(--destructive)')
      await expect(style).toContain('background-color')
      await expect(frame?.className).not.toContain('bg-muted/60')
    }
  },
}

export const ConsumerIconReplacesDefault: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => (
    <StateSurface {...copy} icon={<i data-testid="custom" />} kind="error" />
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)

    await expect(
      canvas.getByTestId('custom').closest('[data-slot="icon-frame"]'),
    ).not.toBeNull()
    await expect(canvasElement.querySelector('svg')).toBeNull()
  },
}

export const NullIconHidesFrame: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <StateSurface {...copy} icon={null} kind="error" />,
  play: async ({ canvasElement }) => {
    await expect(
      canvasElement.querySelector('[data-slot="icon-frame"]'),
    ).toBeNull()
    await expect(canvasElement.querySelector('svg')).toBeNull()
  },
}

export const ActionsKeepConsumerVariantAndHandler: Story = {
  tags: ['!dev', '!autodocs'],
  render: ({ onAction }) => (
    <StateSurface
      {...copy}
      actions={
        <Button onClick={onAction} variant="destructive">
          Try again
        </Button>
      }
      kind="error"
    />
  ),
  play: async ({ args, canvasElement }) => {
    mocked(args.onAction).mockClear()
    const button = within(canvasElement).getByRole('button', {
      name: 'Try again',
    })

    await userEvent.click(button)

    await expect(args.onAction).toHaveBeenCalledOnce()
    await expect(button).toHaveAttribute('data-slot', 'button')
    await expect(button.className.split(' ')).toContain('bg-destructive')
  },
}

export const LoadingBlockHidesChildren: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => (
    <StateGuard
      state="loading"
      surface={{ description: 'Please wait.', title: 'Loading' }}
    >
      {child}
    </StateGuard>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const block = canvasElement.querySelector(
      '[data-slot="state-guard-loading"]',
    )

    await expect(canvas.getByRole('status')).toBe(block)
    await expect(block?.hasAttribute('data-kind')).toBe(false)
    await expect(canvasElement.querySelector('[data-slot="empty"]')).toBeNull()
    await expect(canvas.getByText('Loading')).toBeVisible()
    await expect(canvas.getByText('Please wait.')).toBeVisible()
    await expect(canvas.queryByText('Confidential record')).toBeNull()
  },
}

export const LoadingSpinnerHiddenFromAssistiveTechnology: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => (
    <StateGuard state="loading" surface={{ title: 'Loading' }}>
      {child}
    </StateGuard>
  ),
  play: async ({ canvasElement }) => {
    const spinner = canvasElement.querySelector(
      '[data-slot="state-guard-loading"] svg',
    )

    await expect(spinner).toHaveAttribute('aria-hidden', 'true')
  },
}

export const SurfaceStatesHideChildren: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => (
    <div className="flex flex-col gap-6">
      {kindRoles.map(([state]) => (
        <div data-testid={state} key={state}>
          <StateGuard state={state} surface={copy}>
            {child}
          </StateGuard>
        </div>
      ))}
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)

    for (const [state, role] of kindRoles) {
      const wrapper = canvas.getByTestId(state)
      const root = wrapper.querySelector('[data-slot="empty"]')

      await expect(root).toHaveAttribute('data-kind', state)
      await expect(within(wrapper).getByRole(role)).toBe(root)
      await expect(
        within(wrapper).queryByText('Confidential record'),
      ).toBeNull()
    }
  },
}

export const DataMountsChildren: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => (
    <StateGuard state="data" surface={copy}>
      {child}
    </StateGuard>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)

    await expect(canvas.getByText('Confidential record')).toBeVisible()
    await expect(canvasElement.querySelector('[data-slot="empty"]')).toBeNull()
    await expect(
      canvasElement.querySelector('[data-slot="state-guard-loading"]'),
    ).toBeNull()
  },
}
