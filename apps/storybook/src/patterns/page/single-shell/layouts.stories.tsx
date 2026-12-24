import { SingleShell } from '@tc96/patterns'
import preview from '../../../../.storybook/preview'
import { mobile } from '../page-frame/page-frame-fixtures.tsx'
import {
  SingleShellCanvas,
  singleShellArgs,
  singleShellParameters,
} from './single-shell-fixtures.tsx'

const meta = preview.meta({
  args: singleShellArgs,
  component: SingleShell,
  decorators: [SingleShellCanvas],
  parameters: singleShellParameters,
  tags: ['!autodocs'],
  title: 'Patterns/Page/SingleShell/Layouts',
})

/** For a sidebar the user reads before the record. */
export const SidebarOnLeft = meta.story({ args: { sidebarSide: 'left' } })

/** For a title or properties that need the width of the whole page. */
export const HeaderAcrossSidebar = meta.story({ args: { headerSpan: 'full' } })

/** On a phone or a tablet, for a sidebar that completes the record, such as its documents. */
export const NarrowSidebarOnBottom = meta.story({ globals: mobile })

/** On a phone or a tablet, for a sidebar the user needs before the body of the record. */
export const NarrowSidebarOnTop = meta.story({
  args: { sidebarWhenNarrow: 'top' },
  globals: mobile,
})

/** On a phone or a tablet, for a sidebar the user can do without or reaches another way. */
export const NarrowSidebarHidden = meta.story({
  args: { sidebarWhenNarrow: 'hidden' },
  globals: mobile,
})
