import '../global.css'
import type { Preview } from '@storybook/react-native'
import { ThemeBar } from './theme-bar'

const preview: Preview = {
  decorators: [
    (Story, { parameters }) =>
      parameters.noSafeArea ? (
        <Story />
      ) : (
        <ThemeBar>
          <Story />
        </ThemeBar>
      ),
  ],
}

export default preview
