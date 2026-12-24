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
  title: 'Patterns/Properties/EmailProperty/States',
})

/** No address yet; the add button carries the placeholder. */
export const Empty = meta.story({ args: { value: [] } })

/** The addresses with no way to add or remove. */
export const ReadOnly = meta.story({ args: { readOnly: true } })

/** The add and remove buttons are off. */
export const Disabled = meta.story({ args: { disabled: true } })
