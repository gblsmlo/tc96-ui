import type { Meta, StoryObj } from '@storybook/react-vite'
import { RichTextEditor5 } from '@tc96/blocks/application/rich-text-editor/rich-text-editor-5'
import {
  Navbar,
  NavbarBreadcrumb,
  NavbarEnd,
  NavbarStart,
} from '@tc96/patterns'
import { fn } from 'storybook/test'
import {
  rolloutAuthor,
  rolloutBreadcrumbs,
  rolloutTime,
  rolloutValue,
} from '../fixtures/rich-text-editor-5.ts'

const meta = {
  args: {
    author: rolloutAuthor,
    defaultValue: rolloutValue(),
    formatTime: rolloutTime,
    navbar: ({ status }) => (
      <Navbar>
        <NavbarStart>
          <NavbarBreadcrumb items={rolloutBreadcrumbs} />
        </NavbarStart>
        <NavbarEnd>{status}</NavbarEnd>
      </Navbar>
    ),
    onChange: fn(),
    onDecision: fn(),
    stepDelay: 0,
  },
  component: RichTextEditor5,
  parameters: { layout: 'fullscreen' },
  title: 'Blocks/Application/Rich Text Editor/RichTextEditor5',
} satisfies Meta<typeof RichTextEditor5>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = { name: 'RichTextEditor5' }
