import { ToastProvider } from '@tc96/primitives/toast'
import preview from '../../../.storybook/preview'
import { ComposedToast, toastArgs } from './toast-fixtures.tsx'

const meta = preview.meta({
  title: 'Primitives/Toast/States',
  component: ToastProvider,
  tags: ['!autodocs'],
  render: ({ position }) => (
    <ComposedToast {...toastArgs} position={position} />
  ),
})

/** The work is still running; the user can keep using the page. */
export const Loading = meta.story({
  render: ({ position }) => (
    <ComposedToast {...toastArgs} position={position} type="loading" />
  ),
})
