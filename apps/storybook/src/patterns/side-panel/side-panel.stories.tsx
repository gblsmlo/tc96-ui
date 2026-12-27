import { SidePanel } from '@tc96/patterns'
import preview from '../../../.storybook/preview'
import {
  BesideContent,
  sidePanelArgs,
  sidePanelParameters,
} from './side-panel-fixtures.tsx'

const meta = preview.meta({
  args: sidePanelArgs,
  component: SidePanel,
  decorators: [BesideContent],
  parameters: sidePanelParameters,
  tags: ['autodocs'],
  title: 'Patterns/SidePanel',
})

export const Default = meta.story()
