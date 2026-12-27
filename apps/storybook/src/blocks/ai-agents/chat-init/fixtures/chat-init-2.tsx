import {
  GithubLogoIcon,
  GoogleDriveLogoIcon,
  NotionLogoIcon,
} from '@phosphor-icons/react'
import type { ChatInit2Connector } from '@tc96/blocks/ai-agents/chat-init/chat-init-2'

export const startConnectors: ChatInit2Connector[] = [
  {
    enabled: true,
    icon: <GoogleDriveLogoIcon aria-hidden="true" />,
    id: 'drive',
    label: 'Google Drive',
  },
  {
    enabled: false,
    icon: <NotionLogoIcon aria-hidden="true" />,
    id: 'notion',
    label: 'Notion',
  },
  {
    enabled: false,
    icon: <GithubLogoIcon aria-hidden="true" />,
    id: 'github',
    label: 'GitHub',
  },
]
