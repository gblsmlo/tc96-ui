import { AssetStatWidget } from '@tc96/patterns'
import preview from '../../../../../.storybook/preview'
import { WidgetCanvas } from '../../widgets-fixtures.tsx'
import { assetStatWidgetArgs } from './asset-stat-widget-fixtures.tsx'

const meta = preview.meta({
  args: assetStatWidgetArgs,
  component: AssetStatWidget,
  decorators: [WidgetCanvas],
  tags: ['!autodocs'],
  title: 'Patterns/Widgets/Finance/AssetStatWidget/Variants',
})

/** For the one card of a row that has to stand out. */
export const Inverted = meta.story({ args: { tone: 'inverted' } })
