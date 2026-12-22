import type { Meta, StoryObj } from '@storybook/react-vite'
import { RichTextEditor3 } from '@tc96/blocks/application/rich-text-editor/rich-text-editor-3'
import {
  Navbar,
  NavbarBreadcrumb,
  NavbarEnd,
  NavbarMenu,
  NavbarPeople,
  NavbarStart,
} from '@tc96/patterns'
import { fn } from 'storybook/test'
import {
  contractBreadcrumbs,
  contractValue,
  redlineAuthor,
  redlineAuthors,
  redlineTime,
} from '../fixtures/rich-text-editor-3.ts'

const meta = {
  args: {
    author: redlineAuthor,
    authors: redlineAuthors,
    defaultValue: contractValue(),
    formatTime: redlineTime,
    navbar: ({ menuItems, status }) => (
      <Navbar>
        <NavbarStart>
          <NavbarBreadcrumb items={contractBreadcrumbs} />
        </NavbarStart>
        <NavbarEnd>
          {status}
          <NavbarPeople max={4} people={redlineAuthors} />
          <NavbarMenu>{menuItems}</NavbarMenu>
        </NavbarEnd>
      </Navbar>
    ),
    onChange: fn(),
    onDecision: fn(),
    onExport: fn(),
  },
  component: RichTextEditor3,
  parameters: { layout: 'fullscreen' },
  title: 'Blocks/Application/Rich Text Editor/RichTextEditor3',
} satisfies Meta<typeof RichTextEditor3>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = { name: 'RichTextEditor3' }
