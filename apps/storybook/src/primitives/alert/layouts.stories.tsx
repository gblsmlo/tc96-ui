import type { Meta, StoryObj } from '@storybook/react-vite'
import { Alert } from '@tc96/primitives/alert'
import {
  AlertCanvas,
  AlertParts,
  AlertStackedParagraphs,
  alertArgs,
} from './alert-fixtures.tsx'

const meta = {
  title: 'Primitives/Alert/Layouts',
  component: Alert,
  tags: ['!autodocs'],
  args: { ...alertArgs },
  argTypes: { children: { control: false } },
  decorators: [AlertCanvas],
} satisfies Meta<typeof Alert>

export default meta

type Story = StoryObj<typeof meta>

/** When the title already says the status and an icon adds nothing. */
export const WithoutIcon: Story = {
  args: { children: <AlertParts icon={false} /> },
}

/** When the title says it all and no detail is needed. */
export const WithoutDescription: Story = {
  args: { children: <AlertParts description={false} /> },
}

/** When one sentence carries the whole message. */
export const WithoutTitle: Story = {
  args: { children: <AlertParts title={false} /> },
}

/** When the user can act on the message right from it. */
export const WithActions: Story = {
  args: { children: <AlertParts action /> },
}

/** When the description needs more than one paragraph. */
export const StackedParagraphs: Story = {
  args: { children: <AlertStackedParagraphs /> },
}
