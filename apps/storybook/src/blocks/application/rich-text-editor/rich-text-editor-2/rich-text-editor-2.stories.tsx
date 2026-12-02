import type { Meta, StoryObj } from '@storybook/react-vite'
import { Navbar1 } from '@tc96/ui/blocks/application/navbar/navbar-1'
import { RichTextEditor2 } from '@tc96/ui/blocks/application/rich-text-editor/rich-text-editor-2'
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
      <Navbar1
        breadcrumbs={breadcrumbs}
        collaborators={people.map(({ id, name }) => ({ id, name }))}
        menu={pageMenuItems}
        onShare={fn()}
        status={status}
      />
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
