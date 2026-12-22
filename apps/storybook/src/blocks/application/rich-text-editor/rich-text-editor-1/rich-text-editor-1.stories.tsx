import type { Meta, StoryObj } from '@storybook/react-vite'
import { RichTextEditor1 } from '@tc96/blocks/application/rich-text-editor/rich-text-editor-1'
import {
  Navbar,
  NavbarBreadcrumb,
  NavbarEnd,
  NavbarMenu,
  NavbarStart,
} from '@tc96/patterns'
import { fn } from 'storybook/test'
import {
  launchBrief,
  launchBriefBreadcrumbs,
  launchBriefDescription,
  launchBriefStatus,
  launchBriefTitle,
} from '../fixtures/rich-text-editor-1.ts'

const meta = {
  args: {
    defaultTitle: launchBriefTitle,
    defaultValue: launchBrief,
    description: launchBriefDescription,
    navbar: ({ menuItems, status }) => (
      <Navbar>
        <NavbarStart>
          <NavbarBreadcrumb items={launchBriefBreadcrumbs} />
        </NavbarStart>
        <NavbarEnd>
          {status}
          <NavbarMenu>{menuItems}</NavbarMenu>
        </NavbarEnd>
      </Navbar>
    ),
    onChange: fn(),
    onClear: fn(),
    onCopy: fn(),
    onReadOnlyChange: fn(),
    onSave: fn(),
    onTitleChange: fn(),
    saveDelay: 800,
    status: launchBriefStatus,
  },
  component: RichTextEditor1,
  parameters: { layout: 'fullscreen' },
  title: 'Blocks/Application/Rich Text Editor/RichTextEditor1',
} satisfies Meta<typeof RichTextEditor1>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = { name: 'RichTextEditor1' }
