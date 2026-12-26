import type { Decorator } from '@storybook/react-vite'
import {
  PageFrame,
  type PageFrameProps,
} from '@tc96/patterns/page/composition/page-frame/page-frame'

const pageContainer = (value: unknown): PageFrameProps['container'] =>
  value === 'lg' ? 'lg' : 'md'

export const withSettingsPage: Decorator = (Story, { parameters }) => (
  <PageFrame container={pageContainer(parameters.container)}>
    <Story />
  </PageFrame>
)
