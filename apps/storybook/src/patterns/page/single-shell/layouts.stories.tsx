import { SingleShell } from '@tc96/patterns'
import preview from '../../../../.storybook/preview'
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
