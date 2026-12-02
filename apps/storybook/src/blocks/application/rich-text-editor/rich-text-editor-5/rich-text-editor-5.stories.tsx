import type { Meta, StoryObj } from '@storybook/react-vite'
import { Navbar1 } from '@tc96/ui/blocks/application/navbar/navbar-1'
import { RichTextEditor5 } from '@tc96/ui/blocks/application/rich-text-editor/rich-text-editor-5'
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
      <Navbar1 breadcrumbs={rolloutBreadcrumbs} status={status} />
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
