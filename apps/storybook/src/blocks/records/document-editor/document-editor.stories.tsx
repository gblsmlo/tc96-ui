import type { Meta, StoryObj } from '@storybook/react-vite'
import { DocumentEditor1 as DocumentEditor1Block } from '@tc96/blocks/records/document-editor/document-editor-1'
import { fn } from 'storybook/test'
import {
  launchBrief,
  launchBriefDescription,
  launchBriefStatus,
  launchBriefTitle,
} from './fixtures/document-editor-1.ts'
import { DocumentEditor2 as DocumentEditor2Block } from '@tc96/blocks/records/document-editor/document-editor-2'
import { people, playbook } from './fixtures/document-editor-2.ts'
import { DocumentEditor3 as DocumentEditor3Block } from '@tc96/blocks/records/document-editor/document-editor-3'
import {
  contractValue,
  redlineAuthor,
  redlineAuthors,
  redlineTime,
} from './fixtures/document-editor-3.ts'
import {
  createLocalRoom,
  DocumentEditor4 as DocumentEditor4Block,
} from '@tc96/blocks/records/document-editor/document-editor-4'
import { ToastProvider } from '@tc96/primitives/toast'
import {
  localUser,
  specScript,
  specValue,
  teammateUsers,
} from './fixtures/document-editor-4.ts'
import { DocumentEditor5 as DocumentEditor5Block } from '@tc96/blocks/records/document-editor/document-editor-5'
import {
  rolloutAuthor,
  rolloutTime,
  rolloutValue,
} from './fixtures/document-editor-5.ts'
import { documentEditor1PtBr } from '../../../vocabulary/pt-br/blocks/records/document-editor/document-editor-1.ts'
import { documentEditor2PtBr } from '../../../vocabulary/pt-br/blocks/records/document-editor/document-editor-2.ts'
import { documentEditor3PtBr } from '../../../vocabulary/pt-br/blocks/records/document-editor/document-editor-3.ts'
import { documentEditor4PtBr } from '../../../vocabulary/pt-br/blocks/records/document-editor/document-editor-4.ts'
import { documentEditor5PtBr } from '../../../vocabulary/pt-br/blocks/records/document-editor/document-editor-5.ts'

const meta = {
  component: DocumentEditor1Block,
  parameters: { layout: 'fullscreen' },
  subcomponents: {
    DocumentEditor2: DocumentEditor2Block,
    DocumentEditor3: DocumentEditor3Block,
    DocumentEditor4: DocumentEditor4Block,
    DocumentEditor5: DocumentEditor5Block,
  },
  title: 'Blocks/Records/Document Editor',
} satisfies Meta<typeof DocumentEditor1Block>

export default meta

export const DocumentEditor1: StoryObj<typeof DocumentEditor1Block> = {
  args: {
    ...documentEditor1PtBr,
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
  name: 'DocumentEditor1',
}

export const DocumentEditor2: StoryObj<typeof DocumentEditor2Block> = {
  args: {
    defaultValue: playbook,
    onSave: fn(),
    onSettingsChange: fn(),
    people,
    saveDelay: 800,
  },
  name: 'DocumentEditor2',
  render: (args) => <DocumentEditor2Block {...documentEditor2PtBr} {...args} />,
}

export const DocumentEditor3: StoryObj<typeof DocumentEditor3Block> = {
  args: {
    author: redlineAuthor,
    authors: redlineAuthors,
    defaultValue: contractValue(),
    formatTime: redlineTime,
    onChange: fn(),
    onDecision: fn(),
    onExport: fn(),
  },
  name: 'DocumentEditor3',
  render: (args) => <DocumentEditor3Block {...documentEditor3PtBr} {...args} />,
}

export const DocumentEditor4: StoryObj<typeof DocumentEditor4Block> = {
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
  name: 'DocumentEditor4',
  render: (args) => <DocumentEditor4Block {...documentEditor4PtBr} {...args} />,
}

export const DocumentEditor5: StoryObj<typeof DocumentEditor5Block> = {
  args: {
    author: rolloutAuthor,
    defaultValue: rolloutValue(),
    formatTime: rolloutTime,
    onChange: fn(),
    onDecision: fn(),
    stepDelay: 0,
  },
  name: 'DocumentEditor5',
  render: (args) => <DocumentEditor5Block {...documentEditor5PtBr} {...args} />,
}
