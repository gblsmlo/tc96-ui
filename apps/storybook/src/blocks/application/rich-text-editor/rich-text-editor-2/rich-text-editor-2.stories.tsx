import { ShareNetworkIcon } from '@phosphor-icons/react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { RichTextEditor2 } from '@tc96/blocks/application/rich-text-editor/rich-text-editor-2'
import {
  Navbar,
  NavbarBreadcrumb,
  NavbarEnd,
  NavbarMenu,
  NavbarPeople,
  NavbarStart,
} from '@tc96/patterns'
import { Button } from '@tc96/primitives/button'
import { fn } from 'storybook/test'
import {
  breadcrumbs,
  people,
  playbook,
} from '../fixtures/rich-text-editor-2.ts'

const meta = {
  args: {
    defaultValue: playbook,
    navbar: ({ pageMenuItems, status }) => (
      <Navbar>
        <NavbarStart>
          <NavbarBreadcrumb items={breadcrumbs} />
        </NavbarStart>
        <NavbarEnd>
          {status}
          <NavbarPeople max={4} people={people} />
          <NavbarMenu>{pageMenuItems}</NavbarMenu>
          <Button size="sm">
            <ShareNetworkIcon aria-hidden="true" />
            <span className="max-sm:sr-only">Compartilhar</span>
          </Button>
        </NavbarEnd>
      </Navbar>
    ),
    onSave: fn(),
    onSettingsChange: fn(),
    people,
    saveDelay: 800,
  },
  component: RichTextEditor2,
  parameters: { layout: 'fullscreen' },
  title: 'Blocks/Application/Rich Text Editor/RichTextEditor2',
} satisfies Meta<typeof RichTextEditor2>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = { name: 'RichTextEditor2' }
