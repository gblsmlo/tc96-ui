import type { Meta, StoryObj } from '@storybook/react-vite'
import { Navbar1 } from '@tc96/ui/blocks/application/navbar/navbar-1'
import { RichTextEditor3 } from '@tc96/ui/blocks/application/rich-text-editor/rich-text-editor-3'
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
      <Navbar1
        breadcrumbs={contractBreadcrumbs}
        collaborators={redlineAuthors.map(({ id, name }) => ({ id, name }))}
        menu={menuItems}
        status={status}
      />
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
