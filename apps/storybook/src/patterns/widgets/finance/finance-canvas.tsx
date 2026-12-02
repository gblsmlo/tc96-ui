import type { Decorator } from '@storybook/react-vite'

export const FinanceCanvas: Decorator = (Story, { parameters }) => (
  <div
    className={
      parameters.dashboard
        ? 'mx-auto w-full max-w-5xl p-6'
        : 'mx-auto w-full max-w-md p-6'
    }
  >
    <Story />
  </div>
)
