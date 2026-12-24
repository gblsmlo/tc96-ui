import {
  AssetList,
  AssetListItem,
  MarketShareWidget,
  ShareBar,
} from '@tc96/patterns'
import preview from '../../../../../.storybook/preview'
import { WidgetCanvas } from '../../widgets-fixtures.tsx'
import { marketShareWidgetArgs } from './market-share-widget-fixtures.tsx'

const meta = preview.meta({
  args: marketShareWidgetArgs,
  component: MarketShareWidget,
  decorators: [WidgetCanvas],
  subcomponents: { AssetList, AssetListItem, ShareBar },
  tags: ['autodocs'],
  title: 'Patterns/Widgets/Finance/MarketShareWidget',
})

export const Default = meta.story()
