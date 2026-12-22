import { ToastProvider } from '@tc96/primitives/toast'
import preview from '../../../.storybook/preview'
import { ComposedToast, toastArgs } from './toast-fixtures.tsx'

const meta = preview.meta({
  title: 'Primitives/Toast/Variants',
  component: ToastProvider,
  tags: ['!autodocs'],
  render: ({ position }) => (
    <ComposedToast {...toastArgs} position={position} />
  ),
})

/** For an action that finished as the user expected. */
export const Success = meta.story({
  render: ({ position }) => (
    <ComposedToast {...toastArgs} position={position} type="success" />
  ),
})

/** For an action that failed. */
export const ErrorType = meta.story({
  render: ({ position }) => (
    <ComposedToast {...toastArgs} position={position} type="error" />
  ),
})

/** For news that asks nothing of the user. */
export const Info = meta.story({
  render: ({ position }) => (
    <ComposedToast {...toastArgs} position={position} type="info" />
  ),
})

/** For a risk the user should look at before going on. */
export const Warning = meta.story({
  render: ({ position }) => (
    <ComposedToast {...toastArgs} position={position} type="warning" />
  ),
})
