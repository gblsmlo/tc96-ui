import { PageFrame } from '@tc96/patterns'
import preview from '../../../../.storybook/preview'
import {
  mobile,
  PageFrameCanvas,
  pageFrameArgs,
  pageFrameArgTypes,
  pageFrameParameters,
} from './page-frame-fixtures.tsx'

const meta = preview.meta({
  args: pageFrameArgs,
  argTypes: pageFrameArgTypes,
  component: PageFrame,
  decorators: [PageFrameCanvas],
  parameters: pageFrameParameters,
  tags: ['!autodocs'],
  title: 'Patterns/Page/PageFrame/Layouts',
})

/** For a panel the user reads before the content, such as filters. */
export const SidebarOnLeft = meta.story({ args: { sidebarSide: 'left' } })

/** For a panel that belongs to the whole page and starts at its top. */
export const HeaderOverContent = meta.story({ args: { headerSpan: 'content' } })

/** On a phone or a tablet, for a panel that completes the content, such as details and activity. */
export const NarrowSidebarOnBottom = meta.story({ globals: mobile })

/** On a phone or a tablet, for a panel the user needs before the content, such as filters. */
export const NarrowSidebarOnTop = meta.story({
  args: { sidebarWhenNarrow: 'top' },
  globals: mobile,
})

/** On a phone or a tablet, for a panel the user can do without or reaches another way. */
export const NarrowSidebarHidden = meta.story({
  args: { sidebarWhenNarrow: 'hidden' },
  globals: mobile,
})
