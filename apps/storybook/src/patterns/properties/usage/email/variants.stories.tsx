import { EmailProperty } from '@tc96/patterns'
import preview from '../../../../../.storybook/preview'
import { metaComponent } from '../../../../test-utils/meta-component'
import {
  emailArgs,
  emailArgTypes,
  EmailCanvas,
  type EmailControls,
  ComposedEmail,
} from './email-fixtures'

const meta = preview.type<{ args: EmailControls }>().meta({
  args: emailArgs,
  argTypes: emailArgTypes,
  component: metaComponent<EmailControls>(EmailProperty),
  decorators: [EmailCanvas],
  render: (args) => <ComposedEmail {...args} />,
  tags: ['!autodocs'],
  title: 'Patterns/Properties/EmailProperty/Variants',
})

/** Each address on a filled badge. */
export const Badge = meta.story({ args: { variant: 'badge' } })
