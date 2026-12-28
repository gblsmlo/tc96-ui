import type { Meta, StoryObj } from '@storybook/react-native'
import { SettingsSection } from './settings'
import { AppSettings } from './settings-fixtures'

const meta = {
  title: 'Patterns/SettingsSection',
  component: SettingsSection,
  render: (args) => <AppSettings {...args} />,
} satisfies Meta<typeof SettingsSection>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}
