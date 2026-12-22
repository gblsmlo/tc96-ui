import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  createLocalRoom,
  RichTextEditor4,
} from '@tc96/blocks/application/rich-text-editor/rich-text-editor-4'
import {
  Navbar,
  NavbarBreadcrumb,
  NavbarEnd,
  NavbarStart,
} from '@tc96/patterns'
import { ToastProvider } from '@tc96/primitives/toast'
import { fn } from 'storybook/test'
import {
  localUser,
  specBreadcrumbs,
  specScript,
  specValue,
  teammateUsers,
} from '../fixtures/rich-text-editor-4.ts'

const meta = {
  args: {
    defaultValue: specValue,
    navbar: ({ status }) => (
      <Navbar>
        <NavbarStart>
          <NavbarBreadcrumb items={specBreadcrumbs} />
        </NavbarStart>
        <NavbarEnd>{status}</NavbarEnd>
      </Navbar>
    ),
    onCommentsChange: fn(),
    room: createLocalRoom({ script: specScript, teammates: teammateUsers }),
    user: localUser,
  },
  component: RichTextEditor4,
  decorators: [
    (Story) => (
      <ToastProvider position="bottom-center">
        <Story />
      </ToastProvider>
    ),
  ],
  parameters: { layout: 'fullscreen' },
  title: 'Blocks/Application/Rich Text Editor/RichTextEditor4',
} satisfies Meta<typeof RichTextEditor4>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = { name: 'RichTextEditor4' }
