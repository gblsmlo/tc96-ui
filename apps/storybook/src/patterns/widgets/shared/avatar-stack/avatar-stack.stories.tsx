import { AvatarStack } from '@tc96/patterns'
import preview from '../../../../../.storybook/preview'
import { WidgetCanvas } from '../../widgets-fixtures.tsx'
import { avatarStackArgs } from './avatar-stack-fixtures.tsx'

const meta = preview.meta({
  args: avatarStackArgs,
  component: AvatarStack,
  decorators: [WidgetCanvas],
  tags: ['autodocs'],
  title: 'Patterns/Widgets/Shared/AvatarStack',
})

export const Default = meta.story()
