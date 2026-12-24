import { FlagProperty } from '@tc96/patterns'
import preview from '../../../../../.storybook/preview'
import { metaComponent } from '../../../../test-utils/meta-component'
import {
  flagArgs,
  flagArgTypes,
  FlagCanvas,
  type FlagControls,
  ComposedFlag,
} from './flag-fixtures'

const meta = preview.type<{ args: FlagControls }>().meta({
  args: flagArgs,
  argTypes: flagArgTypes,
  component: metaComponent<FlagControls>(FlagProperty),
  decorators: [FlagCanvas],
  render: (args) => <ComposedFlag {...args} />,
  tags: ['autodocs'],
  title: 'Patterns/Properties/FlagProperty',
})

export const Default = meta.story()
