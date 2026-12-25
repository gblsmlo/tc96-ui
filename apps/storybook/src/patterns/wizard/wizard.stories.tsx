import {
  Wizard,
  WizardFooter,
  WizardNext,
  WizardPrevious,
} from '@tc96/patterns'
import { fn } from 'storybook/test'
import preview from '../../../.storybook/preview'
import { metaComponent } from '../../test-utils/meta-component'
import {
  ComposedWizard,
  wizardArgs,
  wizardArgTypes,
  WizardCanvas,
  wizardParameters,
  type WizardStoryArgs,
} from './wizard-fixtures'

const meta = preview.type<{ args: WizardStoryArgs }>().meta({
  args: { ...wizardArgs, onValueChange: fn() },
  argTypes: wizardArgTypes,
  component: metaComponent<WizardStoryArgs>(Wizard),
  decorators: [WizardCanvas],
  parameters: {
    ...wizardParameters,
    controls: { exclude: ['onNext', 'onValueChange'] },
  },
  render: (args) => <ComposedWizard key={args.value} {...args} />,
  subcomponents: { WizardFooter, WizardNext, WizardPrevious },
  tags: ['autodocs'],
  title: 'Patterns/Wizard',
})

export const Default = meta.story()
