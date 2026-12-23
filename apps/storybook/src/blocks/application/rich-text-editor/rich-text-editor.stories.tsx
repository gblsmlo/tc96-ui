import type { Meta, StoryObj } from '@storybook/react-vite'
import { RichTextEditor1 as RichTextEditor1Block } from '@tc96/blocks/application/rich-text-editor/rich-text-editor-1'
import { fn } from 'storybook/test'
import {
  launchBrief,
  launchBriefDescription,
  launchBriefStatus,
  launchBriefTitle,
} from './fixtures/rich-text-editor-1.ts'
import { RichTextEditor2 as RichTextEditor2Block } from '@tc96/blocks/application/rich-text-editor/rich-text-editor-2'
import { people, playbook } from './fixtures/rich-text-editor-2.ts'
import { RichTextEditor3 as RichTextEditor3Block } from '@tc96/blocks/application/rich-text-editor/rich-text-editor-3'
import {
  contractValue,
  redlineAuthor,
  redlineAuthors,
  redlineTime,
} from './fixtures/rich-text-editor-3.ts'
import {
  createLocalRoom,
  RichTextEditor4 as RichTextEditor4Block,
} from '@tc96/blocks/application/rich-text-editor/rich-text-editor-4'
import { ToastProvider } from '@tc96/primitives/toast'
import {
  localUser,
  specScript,
  specValue,
  teammateUsers,
} from './fixtures/rich-text-editor-4.ts'
import { RichTextEditor5 as RichTextEditor5Block } from '@tc96/blocks/application/rich-text-editor/rich-text-editor-5'
import {
  rolloutAuthor,
  rolloutTime,
  rolloutValue,
} from './fixtures/rich-text-editor-5.ts'
import { richTextEditor1PtBr } from '../../../vocabulary/pt-br/blocks/application/rich-text-editor/rich-text-editor-1.ts'
import { richTextEditor2PtBr } from '../../../vocabulary/pt-br/blocks/application/rich-text-editor/rich-text-editor-2.ts'
import { richTextEditor3PtBr } from '../../../vocabulary/pt-br/blocks/application/rich-text-editor/rich-text-editor-3.ts'
import { richTextEditor4PtBr } from '../../../vocabulary/pt-br/blocks/application/rich-text-editor/rich-text-editor-4.ts'
import { richTextEditor5PtBr } from '../../../vocabulary/pt-br/blocks/application/rich-text-editor/rich-text-editor-5.ts'

const meta = {
  component: RichTextEditor1Block,
  parameters: { layout: 'fullscreen' },
  subcomponents: {
    RichTextEditor2: RichTextEditor2Block,
    RichTextEditor3: RichTextEditor3Block,
    RichTextEditor4: RichTextEditor4Block,
    RichTextEditor5: RichTextEditor5Block,
  },
  title: 'Blocks/Application/Rich Text Editor',
} satisfies Meta<typeof RichTextEditor1Block>

export default meta

export const RichTextEditor1: StoryObj<typeof RichTextEditor1Block> = {
  args: {
    ...richTextEditor1PtBr,
    defaultTitle: launchBriefTitle,
    defaultValue: launchBrief,
    description: launchBriefDescription,
    onChange: fn(),
    onClear: fn(),
    onCopy: fn(),
    onReadOnlyChange: fn(),
    onSave: fn(),
    onTitleChange: fn(),
    saveDelay: 800,
    status: launchBriefStatus,
  },
  name: 'RichTextEditor1',
}

export const RichTextEditor2: StoryObj<typeof RichTextEditor2Block> = {
  args: {
    defaultValue: playbook,
    onSave: fn(),
    onSettingsChange: fn(),
    people,
    saveDelay: 800,
  },
  name: 'RichTextEditor2',
  render: (args) => <RichTextEditor2Block {...richTextEditor2PtBr} {...args} />,
}

export const RichTextEditor3: StoryObj<typeof RichTextEditor3Block> = {
  args: {
    author: redlineAuthor,
    authors: redlineAuthors,
    defaultValue: contractValue(),
    formatTime: redlineTime,
    onChange: fn(),
    onDecision: fn(),
    onExport: fn(),
  },
  name: 'RichTextEditor3',
  render: (args) => <RichTextEditor3Block {...richTextEditor3PtBr} {...args} />,
}

export const RichTextEditor4: StoryObj<typeof RichTextEditor4Block> = {
  args: {
    defaultValue: specValue,
    onCommentsChange: fn(),
    room: createLocalRoom({ script: specScript, teammates: teammateUsers }),
    user: localUser,
  },
  decorators: [
    (Story) => (
      <ToastProvider
        position="bottom-center"
        viewportProps={{ 'aria-label': 'Notificações' }}
      >
        <Story />
      </ToastProvider>
    ),
  ],
  name: 'RichTextEditor4',
  render: (args) => <RichTextEditor4Block {...richTextEditor4PtBr} {...args} />,
}

export const RichTextEditor5: StoryObj<typeof RichTextEditor5Block> = {
  args: {
    author: rolloutAuthor,
    defaultValue: rolloutValue(),
    formatTime: rolloutTime,
    onChange: fn(),
    onDecision: fn(),
    stepDelay: 0,
  },
  name: 'RichTextEditor5',
  render: (args) => <RichTextEditor5Block {...richTextEditor5PtBr} {...args} />,
}
