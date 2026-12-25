import { WidgetFrame } from '@tc96/patterns'
import preview from '../../../../../.storybook/preview'
import { WidgetCanvas } from '../../widgets-fixtures.tsx'
import { widgetFrameArgs } from './widget-frame-fixtures.tsx'

const meta = preview.meta({
  args: widgetFrameArgs,
  component: WidgetFrame,
  decorators: [WidgetCanvas],
  tags: ['autodocs'],
  title: 'Patterns/Widgets/Shared/WidgetFrame',
})

export const Default = meta.story()
