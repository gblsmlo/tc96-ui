import { defaultSettingsLoadLabels } from '../../shared/labels'
import type { SettingsAgent1Labels } from './types'

export const defaultSettingsAgent1Labels: SettingsAgent1Labels = {
  ...defaultSettingsLoadLabels,
  errorTitle: 'Could not load the agent',
  loading: 'Loading agent',
  addStarter: 'Add starter',
  avatarDescription: 'PNG or JPG, at least 256 × 256 px',
  avatarTitle: 'Avatar',
  description: 'How the agent appears to the people who use it.',
  descriptionDescription: 'What the agent does, shown under its name',
  descriptionTitle: 'Description',
  editStarter: 'Edit',
  moveStarterDown: 'Move down',
  moveStarterUp: 'Move up',
  nameDescription: 'Shown in conversations and lists',
  nameTitle: 'Name',
  removeStarter: 'Remove',
  starterActions: (text) => `Actions for ${text}`,
  startersDescription: 'Sentences the agent offers to begin a conversation.',
  startersEmptyDescription: 'Add a sentence people can start from.',
  startersEmptyTitle: 'No conversation starters yet',
  startersTitle: 'Conversation starters',
  title: 'Identity',
  uploadAvatar: 'Upload avatar',
}
