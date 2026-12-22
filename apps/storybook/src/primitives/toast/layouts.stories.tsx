import { ToastProvider } from '@tc96/primitives/toast'
import preview from '../../../.storybook/preview'
import {
  AnchoredToast,
  ComposedToast,
  StackedToasts,
  toastArgs,
} from './toast-fixtures.tsx'

const meta = preview.meta({
  title: 'Primitives/Toast/Layouts',
  component: ToastProvider,
  tags: ['!autodocs'],
  render: ({ position }) => (
    <ComposedToast {...toastArgs} position={position} />
  ),
})

/** When the top left is free, away from actions on the right. */
export const StackAtTopLeft = meta.story({ args: { position: 'top-left' } })

/** When the message belongs to the whole page and is read first. */
export const StackAtTopCenter = meta.story({ args: { position: 'top-center' } })

/** When the bottom of the page holds actions the stack would cover. */
export const StackAtTopRight = meta.story({ args: { position: 'top-right' } })

/** When the content that matters sits on the right. */
export const StackAtBottomLeft = meta.story({
  args: { position: 'bottom-left' },
})

/** When a narrow page, where the message sits near the thumb. */
export const StackAtBottomCenter = meta.story({
  args: { position: 'bottom-center' },
})

/** For a short confirmation that the title says whole. */
export const WithoutDescription = meta.story({
  render: () => <ComposedToast {...toastArgs} description="" />,
})

/** For an event the user can undo or follow up from the message. */
export const ActionBesideText = meta.story({
  render: () => <ComposedToast {...toastArgs} action />,
})

/** When several events arrive before the user dismisses the first. */
export const StackedMessages = meta.story({
  render: () => <StackedToasts />,
})

/** For feedback about one control, shown next to it. */
export const BesideAnAnchor = meta.story({
  render: () => <AnchoredToast />,
})

/** For a few words about one control, shown as a tooltip. */
export const TitleOnlyBesideAnAnchor = meta.story({
  render: () => <AnchoredToast tooltipStyle />,
})
