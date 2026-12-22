import { AnchoredToastProvider, ToastProvider } from '@tc96/primitives/toast'
import preview from '../../../.storybook/preview'
import { ComposedToast, toastArgs } from './toast-fixtures.tsx'

const meta = preview.meta({
  title: 'Primitives/Toast',
  component: ToastProvider,
  subcomponents: { AnchoredToastProvider },
  tags: ['autodocs'],
  render: ({ position }) => (
    <ComposedToast {...toastArgs} position={position} showOnMount={false} />
  ),
})

export const Default = meta.story()
