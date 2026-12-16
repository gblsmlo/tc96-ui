import type { Meta, StoryObj } from '@storybook/react-vite'
import { Checkbox } from '@tc96/primitives/checkbox'
import { checkboxArgs } from './checkbox-fixtures.tsx'
import {
  AriaLabelCheckbox,
  DescribedCheckbox,
  FieldCheckbox,
} from './checkbox-layouts.tsx'

const meta = {
  args: checkboxArgs,
  component: Checkbox,
  tags: ['!autodocs'],
  title: 'Primitives/Checkbox/Layouts',
} satisfies Meta<typeof Checkbox>

export default meta

type Story = StoryObj<typeof meta>

/** The label sits beside the box and the description under the label; choose it when the option needs a sentence of explanation. */
export const DescriptionBelowLabel: Story = {
  render: () => <DescribedCheckbox />,
}

/** The box stands alone and `aria-label` names it; choose it when the row around it already says what it selects, as in a table. */
export const WithoutVisibleLabel: Story = {
  render: () => <AriaLabelCheckbox />,
}

/** The label wraps the box and the description and error sit under it inside a `Field`; choose it in a form that validates. */
export const InField: Story = {
  render: () => <FieldCheckbox />,
}
