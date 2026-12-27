import type { Meta, StoryObj } from '@storybook/react-native'
import { SettingsSection } from './settings'
import { AppSettings } from './settings-fixtures'

const meta = {
  title: 'Patterns/SettingsSection/Layouts',
  component: SettingsSection,
} satisfies Meta<typeof SettingsSection>

export default meta

type Story = StoryObj<typeof meta>

/** When the section has a command of its own. */
export const WithAction: Story = {
  render: (args) => <AppSettings {...args} action />,
}

/** When the group sits under the title of another section. */
export const GroupTitle: Story = {
  render: (args) => <AppSettings {...args} level={3} />,
}

/** When the screen already has a title. */
export const WithoutHeader: Story = {
  render: (args) => <AppSettings {...args} withHeader={false} />,
}
