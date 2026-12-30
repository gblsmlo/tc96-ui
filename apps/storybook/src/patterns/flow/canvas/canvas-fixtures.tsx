import {
  ChatIcon,
  EnvelopeSimpleIcon,
  FileTextIcon,
  ListPlusIcon,
  UserPlusIcon,
} from '@phosphor-icons/react'
import type { Decorator } from '@storybook/react-vite'
import type { FlowCanvasProps } from '@tc96/patterns'
import type { ReactNode } from 'react'

export const flowCanvasControls = {
  include: [
    'edgeControls',
    'stepMenu',
    'snapToGrid',
    'loading',
  ] satisfies (keyof FlowCanvasProps)[],
}

export const fullScreen = {
  docs: { story: { height: '48rem', inline: false } },
  layout: 'fullscreen',
} as const

export const CanvasFrame: Decorator = (Story) => (
  <div className="h-dvh w-full overflow-hidden">
    <Story />
  </div>
)

export const leadRoutingIcons: Record<string, ReactNode> = {
  crm: <UserPlusIcon aria-hidden="true" />,
  email: <EnvelopeSimpleIcon aria-hidden="true" />,
  form: <FileTextIcon aria-hidden="true" />,
  list: <ListPlusIcon aria-hidden="true" />,
  slack: <ChatIcon aria-hidden="true" />,
}
