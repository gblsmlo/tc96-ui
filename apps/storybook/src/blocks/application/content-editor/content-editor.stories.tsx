import type { Meta, StoryObj } from '@storybook/react-vite'
import { ContentEditor1 as ContentEditor1Block } from '@tc96/blocks/application/content-editor/content-editor-1'
import { fn } from 'storybook/test'
import {
  launchBrief,
  launchBriefDescription,
  launchBriefStatus,
  launchBriefTitle,
} from './fixtures/content-editor-1.ts'
import { ContentEditor2 as ContentEditor2Block } from '@tc96/blocks/application/content-editor/content-editor-2'
import { people, playbook } from './fixtures/content-editor-2.ts'
import { ContentEditor3 as ContentEditor3Block } from '@tc96/blocks/application/content-editor/content-editor-3'
import {
  contractValue,
  redlineAuthor,
  redlineAuthors,
  redlineTime,
} from './fixtures/content-editor-3.ts'
import {
  createLocalRoom,
  ContentEditor4 as ContentEditor4Block,
} from '@tc96/blocks/application/content-editor/content-editor-4'
import { ToastProvider } from '@tc96/primitives/toast'
import {
  localUser,
  specScript,
  specValue,
  teammateUsers,
} from './fixtures/content-editor-4.ts'
import { ContentEditor5 as ContentEditor5Block } from '@tc96/blocks/application/content-editor/content-editor-5'
import {
  rolloutAuthor,
  rolloutTime,
  rolloutValue,
} from './fixtures/content-editor-5.ts'
import {
  contentEditor2Labels,
  contentEditor3Labels,
  contentEditor4Labels,
  contentEditor5Labels,
  contentEditor1Labels,
} from '@tc96/locales/pt-BR/blocks/application/content-editor'

import { plannerData } from './fixtures/planner-data-texts.ts'

const meta = {
  component: ContentEditor1Block,
  parameters: { layout: 'fullscreen' },
  subcomponents: {
    ContentEditor2: ContentEditor2Block,
    ContentEditor3: ContentEditor3Block,
    ContentEditor4: ContentEditor4Block,
    ContentEditor5: ContentEditor5Block,
  },
  title: 'Blocks/Application/Content Editor',
} satisfies Meta<typeof ContentEditor1Block>

export default meta

export const ContentEditor1: StoryObj<typeof ContentEditor1Block> = {
  args: {
    labels: contentEditor1Labels,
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
  name: 'ContentEditor1',
}

export const ContentEditor2: StoryObj<typeof ContentEditor2Block> = {
  args: {
    defaultValue: playbook,
    onSave: fn(),
    onSettingsChange: fn(),
    people,
    saveDelay: 800,
  },
  name: 'ContentEditor2',
  render: (args) => (
    <ContentEditor2Block labels={contentEditor2Labels} {...args} />
  ),
}

export const ContentEditor3: StoryObj<typeof ContentEditor3Block> = {
  args: {
    author: redlineAuthor,
    authors: redlineAuthors,
    defaultValue: contractValue(),
    formatTime: redlineTime,
    onChange: fn(),
    onDecision: fn(),
    onExport: fn(),
  },
  name: 'ContentEditor3',
  render: (args) => (
    <ContentEditor3Block labels={contentEditor3Labels} {...args} />
  ),
}

export const ContentEditor4: StoryObj<typeof ContentEditor4Block> = {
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
  name: 'ContentEditor4',
  render: (args) => (
    <ContentEditor4Block labels={contentEditor4Labels} {...args} />
  ),
}

export const ContentEditor5: StoryObj<typeof ContentEditor5Block> = {
  args: {
    author: rolloutAuthor,
    defaultValue: rolloutValue(),
    formatTime: rolloutTime,
    onChange: fn(),
    onDecision: fn(),
    stepDelay: 0,
  },
  name: 'ContentEditor5',
  render: (args) => (
    <ContentEditor5Block
      labels={contentEditor5Labels}
      plannerData={plannerData}
      {...args}
    />
  ),
}
