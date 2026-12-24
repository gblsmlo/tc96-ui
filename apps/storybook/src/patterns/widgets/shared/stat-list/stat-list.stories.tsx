import { StatList } from '@tc96/patterns'
import preview from '../../../../../.storybook/preview'
import { WidgetCanvas } from '../../widgets-fixtures.tsx'
import { statListArgs } from './stat-list-fixtures.tsx'

const meta = preview.meta({
  args: statListArgs,
  component: StatList,
  decorators: [WidgetCanvas],
  tags: ['autodocs'],
  title: 'Patterns/Widgets/Shared/StatList',
})

export const Default = meta.story()
