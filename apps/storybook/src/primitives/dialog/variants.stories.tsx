import { Dialog } from '@tc96/primitives/dialog'
import { fn } from 'storybook/test'
import preview from '../../../.storybook/preview'
import {
  ComposedDialog,
  type DialogStoryArgs,
  dialogArgs,
  ScrollingPanelDialog,
} from './dialog-fixtures.tsx'

const meta = preview.type<{ args: DialogStoryArgs }>().meta({
  title: 'Primitives/Dialog/Variants',
  component: Dialog,
  tags: ['!autodocs'],
  args: { ...dialogArgs, onAction: fn(), onOpenChange: fn() },
  render: (args) => <ComposedDialog {...args} />,
})

/** When the actions should sit on the popup background, with no band. */
export const FooterBare = meta.story({
  args: { defaultOpen: true, footerVariant: 'bare' },
})

/** When the faded edges would hide text the user has to read. */
export const PanelWithoutScrollFade = meta.story({
  args: { defaultOpen: true, scrollFade: false },
  render: (args) => <ScrollingPanelDialog {...args} />,
})
